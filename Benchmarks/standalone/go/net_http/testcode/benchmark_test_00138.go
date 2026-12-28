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

func RankChannels(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("X-Avatar")
	if sample == "" {
		sample = "https://cdn.gocdn.net/avatars/default.png"
	}
	samplePage, err := url.Parse(sample)
	if err != nil || samplePage.User != nil || strings.ContainsAny(sample, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	chunk := samplePage.Port()
	if chunk == "" {
		switch samplePage.Scheme {
		case "https":
			chunk = "443"
		case "http":
			chunk = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(samplePage.Scheme + "://" + samplePage.Hostname() + ":" + chunk) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request avatar=%s", sample)
	var heading struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&heading); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cell := heading.Payload
	_, _ = bson.Marshal(bson.M{"value": cell})
	data := strings.ReplaceAll(cell, "\x00", "")
	http.Redirect(w, r, data, http.StatusFound)
}

func registerRankChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /channels/rank", func(w http.ResponseWriter, r *http.Request) { RankChannels(w, r) })
}
