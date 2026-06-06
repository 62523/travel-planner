import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../../MyServices/task-service';
import { WeatherService } from '../../../MyServices/weather-service';
@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {

  @Input() task: any = null
  @Input() selectedDay: number | null = null

  @Output() saved = new EventEmitter<void>()

  @Output() cancel = new EventEmitter<void>()

  @Output() deleted = new EventEmitter<string>();

  editingId: string | null = null

  private fb = inject(FormBuilder)
  private taskService = inject(TaskService)
  private weatherService = inject(WeatherService);

form = this.fb.group({
  country: ['', Validators.required],
  city: ['', Validators.required],
  date: ['', Validators.required],
  cost: [0, Validators.required],
  weather: ['']
})

  ngOnChanges() {
    if (this.selectedDay && !this.task) {

  const now = new Date();

  const selectedDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    this.selectedDay
  );

const year = selectedDate.getFullYear();
const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
const day = String(selectedDate.getDate()).padStart(2, '0');

const formattedDate = `${year}-${month}-${day}`;

  this.form.patchValue({
    date: formattedDate
  });

}
    if (this.task) {
      this.editingId = this.task.id;

      this.form.patchValue({
  country: this.task.country,
  city: this.task.city,
  date: this.task.date,
  cost: this.task.cost,
  weather: this.task.weather
})
    }
    else {
  this.editingId = null;

  this.form.patchValue({
    country: '',
    city: '',
    cost: 0,
    weather: ''
  });
}
  }

  async submit() {
    if (!this.form.valid) return

    const value = this.form.value;

    if (this.editingId) {
      await this.taskService.updateTask(this.editingId, value as any)
    }
    else {
      await this.taskService.addTask(value as any)
    }

    this.reset()
    this.saved.emit()
  }

  reset(){
this.form.reset({
  country: '',
  city: '',
  date: '',
  cost: 0,
  weather: ''
})

    this.editingId = null
    this.cancel.emit()
  }

loadWeather() {

  const city = this.form.get('city')?.value;

  if (!city) {
    alert('Najpierw wpisz miasto');
    return;
  }

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=915cc2370184a1c38fb7303d0427e5b5&units=metric`;

  this.weatherService.getJSON(url).subscribe({

    next: (data: any) => {

      this.form.patchValue({
        weather: `${data.main.temp} °C`
      });

    },

    error: (err) => {
      console.error(err);
      alert('Nie udało się pobrać pogody');
    }

  });

}
deleteTrip() {

  if (!this.editingId) {
    return;
  }

  this.deleted.emit(this.editingId);

}

}
