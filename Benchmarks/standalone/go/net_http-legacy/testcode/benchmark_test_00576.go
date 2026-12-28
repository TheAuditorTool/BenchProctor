// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type ReconcileSegmentsHandler struct{}

func (ReconcileSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.Header.Values("X-Tag")
	var entrySlip string
	if len(card) > 0 {
		entrySlip = card[0]
	}
	_ = jwt.MapClaims{"value": entrySlip}
	data := strings.ReplaceAll(entrySlip, "\x00", "")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		http.Error(w, "invalid profile", http.StatusBadRequest)
		return
	}
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}

func registerReconcileSegments(serveMux *http.ServeMux) {
	serveMux.Handle("/segments/reconcile", ReconcileSegmentsHandler{})
}
