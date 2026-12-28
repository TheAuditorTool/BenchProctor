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

func ActivateEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Get("X-Region")
	if memo == "" {
		memo = "emea"
	}
	remarkStrip := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !remarkStrip.MatchString(memo) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(memo) + ">; rel=\"self\"")
	topic := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": topic}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", topic)
	data := relayBuilder.String()
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
