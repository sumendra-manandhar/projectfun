import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, ActivatedRoute, RouterModule } from "@angular/router";

@Component({
  selector: "app-user-dashboard",
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./user-dashboard.component.html",
  styles: ``,
})
export class UserDashboardComponent implements OnInit {
  organizations = [
    { id: "org1", name: "Thamali Khaja Ghar" },
    { id: "org2", name: "Bhanjyang Thakali" },
    { id: "org3", name: "Hamro Bhancha" },
    { id: "org4", name: "Lali Gurans Chulo" },
  ];

  selectedOrganizationId: string | null = null;
  showAddForm = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  ngOnInit() {
    // this.route.paramMap.subscribe((params) => {
    //   const orgId = params.get("orgId");
    //   if (orgId) {
    //     this.selectedOrganizationId = orgId;
    //     localStorage.setItem("selectedOrganization", orgId);
    //   } else {
    //     const stored = localStorage.getItem("selectedOrganization");
    //     if (stored) {
    //       this.selectedOrganizationId = stored;
    //     }
    //   }
    // });
  }

  selectOrganization(orgId: string) {
    const org = this.organizations.find((o) => o.id === orgId);
    if (org) {
      localStorage.setItem("selectedOrganization", org.id);
      localStorage.setItem("selectedOrganizationName", org.name);
    }
    this.router.navigate(["org", orgId]);
  }

  goBack() {
    this.selectedOrganizationId = null;
    localStorage.removeItem("selectedOrganization");
    localStorage.removeItem("selectedOrganizationName");
    this.router.navigate(["userdashboard"]);
  }

  addNewOrganization() {
    this.router.navigate(["company-registration"]);
  }
}
