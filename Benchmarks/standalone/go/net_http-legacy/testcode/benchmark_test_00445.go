// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func BatchOrders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("bundle")
	if sentence == "" {
		sentence = "Monitor arm"
	}
	var noteStack int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", sentence).Scan(&noteStack)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(noteStack, 10))
	topic := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": topic}
	data := strings.TrimFunc(topic, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
