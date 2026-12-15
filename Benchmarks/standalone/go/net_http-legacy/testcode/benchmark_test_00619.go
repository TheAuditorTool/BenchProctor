// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": originValue}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", originValue))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitLeases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leases/submit", func(w http.ResponseWriter, r *http.Request) { SubmitLeases(w, r) })
}
