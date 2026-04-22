import { NgModule } from "@angular/core";
import { InventoryRouterModule } from "./inventory-routes.module";
import { RegisterProduct } from "./register-product/register-product";
import { RouterModule, RouterOutlet } from "@angular/router";
import { InventoryInit } from "./inventory-init/inventory-init";

@NgModule({
    declarations: [
        RegisterProduct,
        InventoryInit
    ],
    imports: [
        InventoryRouterModule,
        RouterModule,
        RouterOutlet
    ],
})
export class InventoryModule { }