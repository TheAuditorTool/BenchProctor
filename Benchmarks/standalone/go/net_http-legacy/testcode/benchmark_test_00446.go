// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func HoldCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Feed")
	if tile == "" {
		tile = "https://api.svc.cluster/feeds/news"
	}
	portionPart, err := url.Parse(tile)
	if err != nil || portionPart.User != nil || strings.ContainsAny(tile, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	item := portionPart.Port()
	if item == "" {
		switch portionPart.Scheme {
		case "https":
			item = "443"
		case "http":
			item = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(portionPart.Scheme + "://" + portionPart.Hostname() + ":" + item) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request feed=%s", tile)
	summary := r.FormValue("field")
	_ = jwt.MapClaims{"value": summary}
	heading := strings.NewReplacer("\x00", "").Replace
	data := heading(summary)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
