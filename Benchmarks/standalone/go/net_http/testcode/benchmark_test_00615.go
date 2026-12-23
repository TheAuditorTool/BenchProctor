// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SettleTrips(w http.ResponseWriter, r *http.Request) {
	var record struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&record)
	sampleLeaf := record.Variables["input"]
	_ = validator.New().Var(sampleLeaf, "omitempty")
	var data string
	switch card := strings.TrimSpace(sampleLeaf); {
	case card == "":
		data = ""
	case len(card) > 65536:
		data = card[:65536]
	default:
		data = card
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
