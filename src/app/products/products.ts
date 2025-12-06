import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [RouterModule,CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products = [
    {id: 1, name: "IPhone X", price: 10000, location: "SM Baguio", details: "Excellent Condition"},
    {id: 2, name: "IPhone X", price: 11000, location: "SM Rosales", details: "Excellent Condition"},
    {id: 3, name: "IPhone X", price: 8000, location: "SM Tarlac", details: "Good Condition"},
    {id: 4, name: "IPhone X", price: 12000, location: "SM San Fernando", details: "Like Brand-New"},
    {id: 5, name: "IPhone X", price: 7000, location: "SM Davao", details: "Good Condition with Minimal Issues"},
  ];
}
