import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  reservations:Reservation[]=[]

  getReservation():Reservation[]{
    return this.reservations;
  }

  getReservationById(id:string):Reservation | undefined{
    return this.reservations.find(reservation=>reservation.id==id);
  }

  addReservation(reservation:Reservation):void{
    this.reservations.push(reservation);
  }

  updateReservation(reservation:Reservation):void{
    var index = this.reservations.findIndex(res=>res.id==reservation.id)
    this.reservations[index]=reservation
  }

  deleteReservation(reservation:Reservation):void{
    var index = this.reservations.findIndex(res=>res.id==reservation.id)
    this.reservations.splice(index,1)
  }
}
