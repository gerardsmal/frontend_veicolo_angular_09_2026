import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UtenteServices } from '../../services/utente-services';
import { AuthServices } from '../../auth/auth-services';

@Component({
  imports: [],
  selector: 'app-email-validation',
  styleUrl: './email-validation.css',
  templateUrl: './email-validation.html',
})
export class EmailValidation implements OnInit{
  id: number;
  msg = signal("");

  private readonly route = inject (ActivatedRoute);
  private readonly accountServices  = inject (UtenteServices);

  ngOnInit(): void {
    this.msg.set("");
    this.id = +this.route.snapshot.paramMap.get("id");
    console.log("id:" + this.id);
  }

  validate(){
    this.accountServices.mailValidate(this.id)
      .subscribe(({
        next:((r:any) => {
          this.msg.set("Fate login di nouvo per convalidare la mail");
        }),
        error:((r:any) => {
          this.msg.set("Errore in validation :" + r.error.msg);
        })
      }))
  }
}

