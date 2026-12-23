// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
)

type HoldPositionsHandler struct{}

func (HoldPositionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.FormValue("multipart_field")
	cardTile := r.URL.Query().Get("sort")
	if cardTile == "" {
		cardTile = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cardTile) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", cardTile)
	fmt.Fprintln(os.Stderr, "user action: "+panel)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldPositions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /positions/hold", HoldPositionsHandler{})
}
