import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [CommonModule,RouterModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  productId: number | null = null;
  product: any = null;

  products = [
    {id: 1, name: "IPhone X", price: 10000, location: "SM Baguio", details: "Excellent Condition"},
    {id: 2, name: "IPhone X", price: 11000, location: "SM Rosales", details: "Excellent Condition"},
    {id: 3, name: "IPhone X", price: 8000, location: "SM Tarlac", details: "Good Condition"},
    {id: 4, name: "IPhone X", price: 12000, location: "SM San Fernando", details: "Like Brand-New"},
    {id: 5, name: "IPhone X", price: 7000, location: "SM Davao", details: "Good Condition with Minimal Issues"},
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}
