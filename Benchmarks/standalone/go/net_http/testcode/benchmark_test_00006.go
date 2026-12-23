// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestoreListings(w http.ResponseWriter, r *http.Request) {
	var section struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&section); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noteEntry := section.Item.Value
	_ = validator.New().Var(noteEntry, "omitempty")
	var data string
	switch piece := strings.TrimSpace(noteEntry); {
	case piece == "":
		data = ""
	case len(piece) > 65536:
		data = piece[:65536]
	default:
		data = piece
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
