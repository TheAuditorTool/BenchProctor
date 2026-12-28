// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type HoldGuestsHandler struct{}

func (HoldGuestsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var posting struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&posting)
	quoteBlock := posting.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": quoteBlock})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(quoteBlock)[1]
	passageRecord := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	fmt.Fprintln(os.Stderr, "user action: "+passageRecord)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldGuests(serveMux *http.ServeMux) {
	serveMux.Handle("POST /guests/hold", HoldGuestsHandler{})
}
