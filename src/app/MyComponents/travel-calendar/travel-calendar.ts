import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../MyClasses/task';

@Component({
  selector: 'app-travel-calendar',
  imports: [],
  templateUrl: './travel-calendar.html',
  styleUrl: './travel-calendar.css'
})
export class TravelCalendar {

  @Input() trips: Task[] = [];
  @Output() daySelected = new EventEmitter<number>();
  @Output() tripSelected = new EventEmitter<Task | null>();

currentDate = new Date();

currentMonth = '';
currentYear = 0;

days: number[] = [];

constructor() {
  this.updateCalendar();
}

  selectedDay: number | null = null;

  selectDay(day: number) {

  this.selectedDay = day;
  this.daySelected.emit(day);

  const trip = this.getTripsForDay(day)[0];

  if (trip) {
    this.tripSelected.emit(trip);
  } else {
    this.tripSelected.emit(null);
  }

}

  getTripsForDay(day: number) {

  return this.trips.filter(trip => {

    if (!trip.date) {
      return false;
    }

    const tripDate = new Date(trip.date);

    const tripDay = tripDate.getDate();
    const tripMonth = tripDate.getMonth();
    const tripYear = tripDate.getFullYear();

    const currentMonth = this.currentDate.getMonth();
    const currentYear = this.currentDate.getFullYear();

    return (
      tripDay === day &&
      tripMonth === currentMonth &&
      tripYear === currentYear
    );

  });

}
  updateCalendar() {

  this.currentMonth = this.currentDate.toLocaleString(
    'pl-PL',
    { month: 'long' }
  );

  this.currentYear = this.currentDate.getFullYear();

  const daysInMonth = new Date(
    this.currentYear,
    this.currentDate.getMonth() + 1,
    0
  ).getDate();

  this.days = Array.from(
    { length: daysInMonth },
    (_, i) => i + 1
  );

}
previousMonth() {

  this.currentDate = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth() - 1,
    1
  );

  this.updateCalendar();

}

nextMonth() {

  this.currentDate = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth() + 1,
    1
  );

  this.updateCalendar();

}

}