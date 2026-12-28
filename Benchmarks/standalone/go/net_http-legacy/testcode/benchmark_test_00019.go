// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func ActivateSurveys(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.URL.Query().Get("year")
	if page == "" {
		page = "2026"
	}
	var rowTile int
	if _, err := fmt.Sscanf(page, "%d", &rowTile); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	memo := strconv.Itoa(rowTile)
	log.Printf("request year=%s", memo)
	quote := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": quote}
	var data string
	if quote != "" {
		data = quote
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
