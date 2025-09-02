import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  public nombreUsuario: string = '';
  constructor(public loginService: LoginService) { }

  ngOnInit(): void {
   this.loginService.username$.subscribe(nombre => {
    this.nombreUsuario = nombre;
    });
  }

  salir(): void {
    this.loginService.logout();
  }

}
