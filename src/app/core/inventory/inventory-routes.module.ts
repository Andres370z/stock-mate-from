import { RouterModule, Routes } from "@angular/router";
import { RegisterProduct } from "./register-product/register-product";
import { NgModule } from "@angular/core";
import { InventoryInit } from "./inventory-init/inventory-init";
import { Inventory } from "./Inventory/Inventory";

export const routes: Routes = [
    {
        path: '',
        component: InventoryInit,
        children: [
            {
                path: 'dashboard', component: Inventory,

            },
            {
                path: 'register-product', component: RegisterProduct

            }

        ]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class InventoryRouterModule { }