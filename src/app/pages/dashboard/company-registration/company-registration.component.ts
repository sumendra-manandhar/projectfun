import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-company-registration",
  imports: [CommonModule, FormsModule],
  templateUrl: "./company-registration.component.html",
  styles: [``],
})
export class CompanyRegistrationComponent {
  newCompany = {
    name: "",
    legalName: "",
    code: "",
    panVat: "",
    phoneNumber: "",
    faxNumber: "",
    email: "",
    website: "",
    country: "",
    city: "",
    address: "",
    workspace: "",
    industries: "",
    ownershipType: "Private",
    fiscalYear: "",
    termsAccepted: false,
    privacyAccepted: false,
  };

  constructor(private router: Router) {}

  submit() {
    if (
      !this.newCompany.name ||
      !this.newCompany.legalName ||
      !this.newCompany.code
    ) {
      alert("Please fill in company name, legal name, and code.");
      return;
    }

    localStorage.setItem("newCompany", JSON.stringify(this.newCompany));
    alert("Organization created (mock). Redirecting to user dashboard.");
    this.router.navigate(["/userdashboard"]);
  }

  cancel() {
    this.router.navigate(["/userdashboard"]);
  }
}
