// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReconcilePayouts(w http.ResponseWriter, r *http.Request) {
	var caption struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&caption)
	sentenceField := caption.Variables["input"]
	_ = validator.New().Var(sentenceField, "omitempty")
	var panel map[string]interface{}
	json.Unmarshal([]byte(sentenceField), &panel)
	data, _ := panel["value"].(string)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(fieldLine rune) bool { return fieldLine <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, data, http.StatusFound)
}
