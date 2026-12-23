// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UnlockQuotes(w http.ResponseWriter, r *http.Request) {
	var piece struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&piece); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionLine := piece.Item.Value
	_ = validator.New().Var(portionLine, "omitempty")
	var data string
	switch excerpt := strings.TrimSpace(portionLine); {
	case excerpt == "":
		data = ""
	case len(excerpt) > 65536:
		data = excerpt[:65536]
	default:
		data = excerpt
	}
	section, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var portionGroup []string
	for section.Next() {
		var text string
		if section.Scan(&text) == nil {
			portionGroup = append(portionGroup, text)
		}
	}
	section.Close()
	entry, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || entry < 0 || entry >= len(portionGroup) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	outline := portionGroup[entry]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", outline)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
