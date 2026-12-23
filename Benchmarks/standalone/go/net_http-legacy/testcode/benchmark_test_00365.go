// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestorePeriods(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.URL.Query().Get("archived")
	if panel == "" {
		panel = "0"
	}
	tileExtent := strings.ToLower(panel)
	if !strings.HasPrefix(tileExtent, "t") && !strings.HasPrefix(tileExtent, "f") && tileExtent != "1" && tileExtent != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatBool(strings.HasPrefix(tileExtent, "t") || tileExtent == "1")
	w.Header().Set("X-Archived", caption)
	extent := r.Header.Get("Origin")
	_ = validator.New().Var(extent, "omitempty")
	data := strings.Join(strings.FieldsFunc(extent, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}
