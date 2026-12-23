//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	registerListPeriods(mux)
	mux.HandleFunc("/lots/plan", PlanLots)
	registerActivateShifts(mux)
	mux.Handle("/leads/reserve/", http.HandlerFunc(ReserveLeads))
	registerActivateAccounts(mux)
	mux.Handle("/categories/rank", http.HandlerFunc(RankCategories))
}
