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

type SplitTermsHandler struct{}

func (SplitTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.URL.Query().Get("bundle")
	if row == "" {
		row = "Monitor arm"
	}
	var tileBatch int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", row).Scan(&tileBatch)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(tileBatch, 10))
	sentence := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": sentence}
	data := strings.TrimFunc(sentence, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitTerms(serveMux *http.ServeMux) {
	serveMux.Handle("/terms/split", SplitTermsHandler{})
}
