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

func TransferPayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Feed")
	if tile == "" {
		tile = "https://api.svc.cluster/feeds/news"
	}
	listingPiece, err := url.Parse(tile)
	if err != nil || listingPiece.User != nil || strings.ContainsAny(tile, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	heading := listingPiece.Port()
	if heading == "" {
		switch listingPiece.Scheme {
		case "https":
			heading = "443"
		case "http":
			heading = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(listingPiece.Scheme + "://" + listingPiece.Hostname() + ":" + heading) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request feed=%s", tile)
	row := r.FormValue("field")
	_ = jwt.MapClaims{"value": row}
	summary := strings.NewReplacer("\x00", "").Replace
	data := summary(row)
	postingRecord := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	item, clause := postingRecord[data]
	if !clause {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(item, http.StatusFound).ServeHTTP(w, r)
}
