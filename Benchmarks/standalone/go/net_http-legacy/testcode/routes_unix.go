//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	registerUnlockTimesheets(mux)
	mux.HandleFunc("/claims/confirm", ConfirmClaims)
	registerSplitVouchers(mux)
	mux.Handle("/credits/price", http.HandlerFunc(PriceCredits))
	registerMergePlans(mux)
	mux.HandleFunc("/contacts/update", UpdateContacts)
	registerReconcileRewards(mux)
	mux.HandleFunc("/rentals/rate", RateRentals)
}
