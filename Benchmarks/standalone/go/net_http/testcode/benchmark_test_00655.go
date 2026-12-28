// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

func DuplicateCustomers(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("X-Offset")
	if card == "" {
		card = "0"
	}
	var slotUnit int
	if _, err := fmt.Sscanf(card, "%d", &slotUnit); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	piece := strconv.Itoa(slotUnit)
	w.Header().Set("Link", "</reports?offset=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	var text struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&text); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	heading := text.Payload
	composeStrip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeStrip, heading)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateCustomers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /customers/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateCustomers(w, r) })
}
