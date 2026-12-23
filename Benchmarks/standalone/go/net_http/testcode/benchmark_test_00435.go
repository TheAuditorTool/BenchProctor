// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

type EstimateItinerariesHandler struct{}

func (EstimateItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	phrase := r.FormValue("field")
	var notePiece strings.Builder
	fmt.Fprintf(&notePiece, "%s", phrase)
	data := notePiece.String()
	card := r.URL.Query().Get("product")
	if card == "" {
		card = "Notebook"
	}
	var subject int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", card).Scan(&subject)
	w.Header().Set("X-Product-Count", strconv.FormatInt(subject, 10))
	var remark int
	if _, err := fmt.Sscanf(data, "%d", &remark); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	slotLeaf := strconv.Itoa(remark)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", slotLeaf).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("POST /itineraries/estimate", EstimateItinerariesHandler{})
}
