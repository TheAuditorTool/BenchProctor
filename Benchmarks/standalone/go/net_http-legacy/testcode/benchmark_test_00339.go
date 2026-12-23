// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func TallyBids(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	subject := r.Header.Get("X-Theme")
	if subject == "" {
		subject = "classic"
	}
	elementItem := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !elementItem.MatchString(subject) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", subject)
	var posting struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&posting); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	block := posting.Payload
	_ = jwt.MapClaims{"value": block}
	excerpt := strings.NewReplacer("\x00", "").Replace
	data := excerpt(block)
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
