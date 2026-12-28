//go:build unix

package testcode

import "net/http"

func RegisterUnixRoutes(mux *http.ServeMux) {
	mux.HandleFunc("POST /trips/restore", RestoreTrips)
	mux.HandleFunc("POST /positions/summarize", SummarizePositions)
	tenantsMux.HandleFunc("POST /duplicate", DuplicateTenants)
	shipmentsMux.HandleFunc("POST /detail", DetailShipments)
	shipmentsMux.HandleFunc("POST /detail/draft", StoreDetailShipments)
	wishlistsMux.HandleFunc("POST /summarize", SummarizeWishlists)
	wishlistsMux.HandleFunc("POST /summarize/draft", StoreSummarizeWishlists)
	mux.HandleFunc("POST /carriers/reassign", ReassignCarriers)
}
