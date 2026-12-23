// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type RescheduleListingsHandler struct{}

func (RescheduleListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Avatar")
	if section == "" {
		section = "https://cdn.gocdn.net/avatars/default.png"
	}
	elementPart, err := url.Parse(section)
	if err != nil || elementPart.User != nil || strings.ContainsAny(section, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	card := elementPart.Port()
	if card == "" {
		switch elementPart.Scheme {
		case "https":
			card = "443"
		case "http":
			card = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(elementPart.Scheme + "://" + elementPart.Hostname() + ":" + card) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request avatar=%s", section)
	segment := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(segment)
	var sentence strings.Builder
	fmt.Fprintf(&sentence, "%s", segment)
	data := sentence.String()
	http.Redirect(w, r, data, http.StatusFound)
}

func registerRescheduleListings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /listings/reschedule", RescheduleListingsHandler{})
}
