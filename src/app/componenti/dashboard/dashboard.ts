import { Component, inject, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthServices } from '../../auth/auth-services';
import { UtilitiesServices } from '../../services/utilities-services';
import { Login } from '../../dialogs/login/login';
import { MatMenuModule } from '@angular/material/menu';
import { UtenteServices } from '../../services/utente-services';
import { Registrazione } from '../../dialogs/registrazione/registrazione';
import { ChangePassword } from '../../dialogs/change-password/change-password';
import { AutentificazioneServices } from '../../security/autentificazione-services';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-dashboard',
  imports: [MatSidenavModule, MatListModule, RouterLink, RouterOutlet, RouterLinkActive, MatIconModule,
    MatButtonModule, MatToolbarModule, MatMenuModule, MatBadgeModule, MatCardModule, MatCheckboxModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  public readonly auth = inject(AuthServices);
  private readonly rounting = inject(Router);
  private readonly util = inject(UtilitiesServices);
  private readonly utenteServices = inject(UtenteServices);
  private readonly autentificazioneServices = inject(AutentificazioneServices);

  loading = signal(false);
  constructor() { }

  login() {
    this.util.openDialog(Login,
      {},
      {
        width: '500px',
        disableClose: false
      }
    )
  }

  changePWD() {
    this.util.openDialog(ChangePassword,
      {},
      {
        width: '400px',
        disableClose: false,
      }
    )
  }

  profile() {
    this.utenteServices.findByUserName()
      .subscribe({
        next: ((r: any) => {
          this.util.openDialog(Registrazione,
            {
              account: r,
              mode: "U"
            },
            {
              width: '90vw',
              maxWidth: '1200px',
              height: 'auto',
            }
          );
        }),
        error: ((r: any) => {
          console.log("error getAccount:" + r.error.msg);
        })
      })
  }
  logout() {
    console.log("logout");
    this.auth.resetAll();
    this.autentificazioneServices.logout()
      .subscribe({
        next: () => {
          this.rounting.navigate(['/dash'])
        }
      })

  }

   onResendChange(e: MatCheckboxChange) {
    if (e.checked) {
      this.loading.set(true);
      this.utenteServices.sendValidationMail()
        .subscribe({
          next: ((r: any) => {
            e.source.checked = false;
             this.loading.set(false);
          }),
          error: ((r: any) => {
            console.log("error:" + r.error.msg)
          })
        })
   }
  }
}
