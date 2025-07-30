import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private reservations:Reservation[]=[]
  constructor(){
    var savedReservations = localStorage.getItem("reservations")
    this.reservations = savedReservations ? JSON.parse(savedReservations) : []
  }

  getReservations():Reservation[]{
    return this.reservations;
  }

  getReservationById(id:string):Reservation | undefined{
    return this.reservations.find(reservation=>reservation.id==id);
  }

  addReservation(reservation:Reservation):void{
    this.reservations.push(reservation);
    localStorage.setItem("reservations",JSON.stringify(this.reservations))
  }

  updateReservation(reservation:Reservation):void{
    var index = this.reservations.findIndex(res=>res.id==reservation.id)
    this.reservations[index]=reservation
    localStorage.setItem("reservations",JSON.stringify(this.reservations))
  }

  deleteReservation(reservation:Reservation):void{
    var index = this.reservations.findIndex(res=>res.id==reservation.id)
    this.reservations.splice(index,1)
    localStorage.setItem("reservations",JSON.stringify(this.reservations))
  }
}
