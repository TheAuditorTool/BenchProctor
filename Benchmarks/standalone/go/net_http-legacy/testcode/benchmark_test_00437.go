// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func UnlockItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("Authorization")
	data := strings.Join(strings.FieldsFunc(field, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	listingLot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	portion, err := listingLot.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	portion.Body.Close()
	if portion.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
