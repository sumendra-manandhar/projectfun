import { Injectable } from "@angular/core";
import { Router } from "@angular/router";

@Injectable({ providedIn: "root" })
export class AuthService {
  private readonly storageKey = "isLoggedIn";

  constructor(private router: Router) {}

  isAuthenticated(): boolean {
    const localValue = localStorage.getItem(this.storageKey);
    return localValue === "true";
  }

  login(): void {
    localStorage.setItem(this.storageKey, "true");
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.router.navigate(["/signin"]);
  }
}
