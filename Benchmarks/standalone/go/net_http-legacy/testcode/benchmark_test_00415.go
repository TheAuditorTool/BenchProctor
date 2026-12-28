// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func ShowShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.URL.Query().Get("year")
	if field == "" {
		field = "2026"
	}
	var noteLot int
	if _, err := fmt.Sscanf(field, "%d", &noteLot); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	quote := strconv.Itoa(noteLot)
	log.Printf("request year=%s", quote)
	page := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": page}
	var data string
	if page != "" {
		data = page
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
