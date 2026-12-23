// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func BatchBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var summary struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&summary); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerptSheet := summary.Payload
	_ = jwt.MapClaims{"value": excerptSheet}
	var clause []string
	for _, heading := range strings.Split(excerptSheet, ",") {
		if heading != "" {
			clause = append(clause, heading)
		}
	}
	data := strings.Join(clause, ",")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(portion rune) bool { return portion <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
