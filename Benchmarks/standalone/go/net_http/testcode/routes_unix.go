//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	workordersMux.HandleFunc("POST /price", PriceWorkorders)
	registerReconcileShifts(mux)
	mux.HandleFunc("POST /benefits/list", ListBenefits)
	mux.Handle("POST /deposits/track", http.HandlerFunc(TrackDeposits))
	mux.HandleFunc("POST /deliveries/estimate", EstimateDeliveries)
	mux.Handle("POST /units/split", http.HandlerFunc(SplitUnits))
	mux.Handle("POST /tasks/assign", http.HandlerFunc(AssignTasks))
	mux.Handle("POST /patients/unlock", http.HandlerFunc(UnlockPatients))
}
