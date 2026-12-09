/*
Versão: 1.004
Data Criação: 06/08/2018
*/

import { Injectable } from '@angular/core';
import { PoBreadcrumb } from '@po-ui/ng-components';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';

@Injectable()
export class BreadcrumbControlService {
    breadcrumb: PoBreadcrumb = { items: [] };

    constructor() { }

    public newBreadcrumb(): void {
        this.breadcrumb = { items: [] };
    }

    public addBreadcrumb(literal: string, activatedRoute: ActivatedRoute): void {
        // `_routerState` is an internal Angular property, not part of the public ActivatedRouteSnapshot typing.
        const snapshot = activatedRoute.snapshot as ActivatedRouteSnapshot & { _routerState: { url: string } };
        this.addBreadcrumbURL(literal, decodeURIComponent(snapshot._routerState.url));
    }

    public addBreadcrumbURL(literal: string, url: string): void {
        if (!literal || literal === '') { return; }
        if (!this.breadcrumb) { this.newBreadcrumb(); }

        const breadcrumbAux: PoBreadcrumb = { items: [] };

        for (let idx = 0; idx < this.breadcrumb.items.length; idx++) {
            if (this.breadcrumb.items[idx].label !== literal) {
                breadcrumbAux.items.push(this.breadcrumb.items[idx]);
            } else {
                break;
            }
        }

        breadcrumbAux.items.push({ label: literal, link: url });

        this.breadcrumb = breadcrumbAux;
    }

    public updBreadcrumbURL(literal: string, valueOld: string, valueNew: string): void {
        let currentRouterURL = this.getCurrentRouter();

        if (!currentRouterURL) { return; }
        if (!valueOld) { return; }
        if (!valueNew) { return; }

        currentRouterURL = currentRouterURL.replace(valueOld, valueNew);
        this.addBreadcrumbURL(literal, currentRouterURL);
    }

    public delBreadcrumb(literal: string): void {
        if (!literal || literal === '') { return; }
        if (!this.breadcrumb || !this.breadcrumb.items) { return; }
        if (this.breadcrumb.items.length === 0) { return; }

        const breadcrumbAux: PoBreadcrumb = { items: [] };

        for (let idx = 0; idx < this.breadcrumb.items.length; idx++) {
            if (this.breadcrumb.items[idx].label !== literal) {
                breadcrumbAux.items.push(this.breadcrumb.items[idx]);
            }
        }

        this.breadcrumb = breadcrumbAux;
    }

    public getBreadcrumb(): PoBreadcrumb {
        if (!this.breadcrumb) { this.newBreadcrumb(); }
        return this.breadcrumb;
    }

    public getCurrentRouter(): string {
        if (!this.breadcrumb) { this.newBreadcrumb(); }
        if (!this.breadcrumb.items) { return ''; }
        if (this.breadcrumb.items.length <= 0) { return ''; }

        return this.breadcrumb.items[this.breadcrumb.items.length - 1].link || '';
    }

    public getPrevRouter(): string {
        if (!this.breadcrumb) { this.newBreadcrumb(); }
        if (!this.breadcrumb.items) { return ''; }
        if (this.breadcrumb.items.length <= 1) { return ''; }

        return this.breadcrumb.items[this.breadcrumb.items.length - 2].link || '';
    }

    public hasPreviousRouter(): boolean {
        return this.breadcrumb.items.length > 1;
    }
}
