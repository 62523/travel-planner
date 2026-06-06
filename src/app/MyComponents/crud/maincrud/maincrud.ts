import { Component, inject, OnInit } from '@angular/core';
import { TaskService } from '../../../MyServices/task-service';
import { CommonModule } from '@angular/common';
import { TaskForm } from '../task-form/task-form';
import { TravelCalendar } from '../../travel-calendar/travel-calendar';
@Component({
  selector: 'app-maincrud',
  imports: [CommonModule,TaskForm,TravelCalendar],
  templateUrl: './maincrud.html',
  styleUrl: './maincrud.css',
})
export class Maincrud implements OnInit {

  private taskService = inject(TaskService)

  tasks$ = this.taskService.tasks$

  selectedTask: any = null
  selectedDay: number | null = null;
onTripSelected(trip: any) {

  if (trip) {
    this.selectedTask = trip;
  } else {
    this.selectedTask = null;
  }

}
  ngOnInit(): void {
    this.taskService.loadTasks()
    this.taskService.listenRealtime()
  }

  onSaved(){
    this.selectedTask=null;
    this.taskService.loadTasks();
  }

  onCancel(){
    this.selectedTask=null;
  }

  async update(task:any){
    this.selectedTask=task
  }

 async delete(id: string) {

  await this.taskService.deleteTask(id);

  this.selectedTask = null;

  await this.taskService.loadTasks();

}



}
