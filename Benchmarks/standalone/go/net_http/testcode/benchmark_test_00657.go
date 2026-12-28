// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"
)

func SettlePromotions(w http.ResponseWriter, r *http.Request) {
	var fragment struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&fragment); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cardRow := fragment.Item.Value
	var data string
	if len(cardRow) > 0 {
		data = cardRow
	} else {
		data = "default"
	}
	posting := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !posting.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
