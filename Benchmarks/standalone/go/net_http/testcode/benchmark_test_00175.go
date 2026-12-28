// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PrioritizeItineraries(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Canonical")
	if heading == "" {
		heading = "/orders"
	}
	if !strings.HasPrefix(heading, "/") || strings.HasPrefix(heading, "//") || strings.ContainsRune(heading, '\\') || strings.IndexFunc(heading, func(draftStrip rune) bool { return draftStrip <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Canonical", heading)
	sample := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": sample})
	data, _ := strings.CutPrefix(sample, "\ufeff")
	portionPiece := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	fragmentSlip, partPiece := portionPiece[data]
	if !partPiece {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	w.Header().Set("Location", fragmentSlip)
	w.WriteHeader(http.StatusSeeOther)
}
