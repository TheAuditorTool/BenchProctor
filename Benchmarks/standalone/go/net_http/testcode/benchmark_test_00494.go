// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func DetailWarranties(w http.ResponseWriter, r *http.Request) {
	var chunk struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&chunk)
	remarkTile := chunk.Variables["input"]
	_ = validator.New().Var(remarkTile, "omitempty")
	data, err := strconv.Unquote(remarkTile)
	if err != nil {
		data = remarkTile
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
