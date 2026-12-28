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

func SuspendLoans(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("X-Offset")
	if text == "" {
		text = "0"
	}
	var elementRecord int
	if _, err := fmt.Sscanf(text, "%d", &elementRecord); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	section := strconv.Itoa(elementRecord)
	w.Header().Set("Link", "</reports?offset=" + url.QueryEscape(section) + ">; rel=\"self\"")
	var strip struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&strip); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	heading := strip.Payload
	composeUnit := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeUnit, heading)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow(fmt.Sprintf(`SELECT id, name FROM "%s"`, strings.ReplaceAll(data, `"`, `""`))).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
