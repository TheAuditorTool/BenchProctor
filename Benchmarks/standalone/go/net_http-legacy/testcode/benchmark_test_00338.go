// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SettleShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.Header.Get("X-Region")
	if quote == "" {
		quote = "emea"
	}
	sampleEntry := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !sampleEntry.MatchString(quote) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(quote) + ">; rel=\"self\"")
	field := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": field}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", field)
	data := relayBuilder.String()
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
