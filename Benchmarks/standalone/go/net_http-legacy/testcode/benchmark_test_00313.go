// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

type DuplicateGuestsHandler struct{}

func (DuplicateGuestsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var strip struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&strip); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	quotePage := strip.Item.Value
	_ = (&yaml.Node{}).Encode(quotePage)
	var data string
	if len(quotePage) > 0 {
		data = quotePage
	} else {
		data = "default"
	}
	card := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !card.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateGuests(serveMux *http.ServeMux) {
	serveMux.Handle("/guests/duplicate", DuplicateGuestsHandler{})
}
