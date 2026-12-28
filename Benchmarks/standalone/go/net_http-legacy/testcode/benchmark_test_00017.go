// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

type HoldPrescriptionsHandler struct{}

func (HoldPrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": memo}
	pageField := context.WithValue(context.Background(), ctxKey("request_value"), memo)
	data, _ := pageField.Value(ctxKey("request_value")).(string)
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldPrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("/prescriptions/hold", HoldPrescriptionsHandler{})
}
