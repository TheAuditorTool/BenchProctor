// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PrioritizeShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var piece strings.Builder
	fmt.Fprintf(&piece, "%s", fieldValue)
	data := piece.String()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerPrioritizeShipments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/shipments/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizeShipments(w, r) })
}
