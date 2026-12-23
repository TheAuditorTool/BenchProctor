// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func UnlockPurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var excerpt struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&excerpt); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionLot := excerpt.Payload
	_ = jwt.MapClaims{"value": portionLot}
	data := fmt.Sprintf("%.65536s", portionLot)
	block := r.URL.Query().Get("sort")
	if block == "" {
		block = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(block) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", block)
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
