// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SettleBudgets(w http.ResponseWriter, r *http.Request) {
	var draft struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&draft)
	blockStrip := draft.Variables["input"]
	_ = validator.New().Var(blockStrip, "omitempty")
	var data string
	switch section := strings.TrimSpace(blockStrip); {
	case section == "":
		data = ""
	case len(section) > 65536:
		data = section[:65536]
	default:
		data = section
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(card rune) bool { return card <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
