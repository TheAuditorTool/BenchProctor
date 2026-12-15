//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	registerReassignPlans(mux)
	registerCancelShipments(mux)
	departmentsMux.HandleFunc("POST /plan", PlanDepartments)
	mux.Handle("POST /grants/submit", http.HandlerFunc(SubmitGrants))
	mux.HandleFunc("POST /packages/list", ListPackages)
	mux.Handle("POST /installments/batch", http.HandlerFunc(BatchInstallments))
	registerReserveTenants(mux)
}
