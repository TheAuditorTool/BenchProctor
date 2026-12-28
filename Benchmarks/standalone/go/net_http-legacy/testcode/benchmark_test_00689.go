// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ArchiveEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var caption struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&caption)
	tileBlock := caption.Variables["input"]
	_ = jwt.MapClaims{"value": tileBlock}
	entry := context.WithValue(context.Background(), ctxKey("request_value"), tileBlock)
	data, _ := entry.Value(ctxKey("request_value")).(string)
	row, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var excerpt []string
	for row.Next() {
		var postingPart string
		if row.Scan(&postingPart) == nil {
			excerpt = append(excerpt, postingPart)
		}
	}
	row.Close()
	panel, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || panel < 0 || panel >= len(excerpt) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	blockPage := excerpt[panel]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", blockPage)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
