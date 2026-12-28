// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveRewards(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Avatar")
	if caption == "" {
		caption = "https://cdn.gocdn.net/avatars/default.png"
	}
	phraseField, err := url.Parse(caption)
	if err != nil || phraseField.User != nil || strings.ContainsAny(caption, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	panel := phraseField.Port()
	if panel == "" {
		switch phraseField.Scheme {
		case "https":
			panel = "443"
		case "http":
			panel = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(phraseField.Scheme + "://" + phraseField.Hostname() + ":" + panel) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request avatar=%s", caption)
	var chunk struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&chunk); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	heading := chunk.Payload
	_, _ = bson.Marshal(bson.M{"value": heading})
	data := strings.ReplaceAll(heading, "\x00", "")
	tileStrip := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	postingCard, sheetEntry := tileStrip[data]
	if !sheetEntry {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, postingCard, http.StatusFound)
}

func registerArchiveRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rewards/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveRewards(w, r) })
}
