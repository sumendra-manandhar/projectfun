import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { EcommerceMetricsComponent } from "../../../shared/components/ecommerce/ecommerce-metrics/ecommerce-metrics.component";
import { MonthlySalesChartComponent } from "../../../shared/components/ecommerce/monthly-sales-chart/monthly-sales-chart.component";
import { MonthlyTargetComponent } from "../../../shared/components/ecommerce/monthly-target/monthly-target.component";
import { StatisticsChartComponent } from "../../../shared/components/ecommerce/statics-chart/statics-chart.component";
import { DemographicCardComponent } from "../../../shared/components/ecommerce/demographic-card/demographic-card.component";
import { RecentOrdersComponent } from "../../../shared/components/ecommerce/recent-orders/recent-orders.component";

export interface OrgStats {
  customers: number;
  orders: number;
  revenue: number;
  growth: number;
  activeUsers: number;
  conversionRate: number;
}

@Component({
  selector: "app-ecommerce",
  imports: [
    CommonModule,
    EcommerceMetricsComponent,
    MonthlySalesChartComponent,
    MonthlyTargetComponent,
    StatisticsChartComponent,
    DemographicCardComponent,
    RecentOrdersComponent,
  ],
  templateUrl: "./ecommerce.component.html",
})
export class EcommerceComponent implements OnInit {
  organizations = [
    { id: "org1", name: "Thamali Khaja Ghar" },
    { id: "org2", name: "Bhanjyang Thakali" },
    { id: "org3", name: "Hamro Bhancha" },
    { id: "org4", name: "Lali Gurans Chulo" },
  ];

  organizationStats: Record<string, OrgStats> = {
    org1: {
      customers: 3782,
      orders: 5359,
      revenue: 234000,
      growth: 12,
      activeUsers: 860,
      conversionRate: 2.3,
    },
    org2: {
      customers: 5620,
      orders: 7244,
      revenue: 310500,
      growth: 18,
      activeUsers: 1200,
      conversionRate: 3.1,
    },
    org3: {
      customers: 2987,
      orders: 4120,
      revenue: 189000,
      growth: 9,
      activeUsers: 650,
      conversionRate: 1.9,
    },
    org4: {
      customers: 4575,
      orders: 6012,
      revenue: 274100,
      growth: 15,
      activeUsers: 1025,
      conversionRate: 2.7,
    },
  };

  selectedOrganizationId: string | null = null;
  selectedOrganization = "Default Organization";
  currentStats: OrgStats = this.organizationStats["org1"];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  selectStats(orgId: string) {
    const stats = this.organizationStats[orgId];
    if (stats) {
      this.currentStats = stats;
    } else {
      this.currentStats = {
        customers: 0,
        orders: 0,
        revenue: 0,
        growth: 0,
        activeUsers: 0,
        conversionRate: 0,
      };
    }
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const orgId = params.get("orgId");
      if (orgId) {
        this.selectedOrganizationId = orgId;
        const org = this.organizations.find((o) => o.id === orgId);
        this.selectedOrganization = org ? org.name : "Unknown Organization";
        this.selectStats(orgId);
        localStorage.setItem("selectedOrganization", orgId);
        localStorage.setItem(
          "selectedOrganizationName",
          this.selectedOrganization,
        );
      } else {
        const storedId = localStorage.getItem("selectedOrganization");
        const storedName = localStorage.getItem("selectedOrganizationName");
        if (storedId && storedName) {
          this.selectedOrganizationId = storedId;
          this.selectedOrganization = storedName;
          this.selectStats(storedId);
        }
      }
    });
  }

  switchOrganization(orgId: string) {
    const org = this.organizations.find((o) => o.id === orgId);
    if (!org) return;
    this.selectedOrganizationId = org.id;
    this.selectedOrganization = org.name;
    this.selectStats(org.id);
    localStorage.setItem("selectedOrganization", org.id);
    localStorage.setItem("selectedOrganizationName", org.name);
    this.router.navigate(["org", org.id]);
  }
}
