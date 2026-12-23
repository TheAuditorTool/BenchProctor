// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func RateBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.URL.Query().Get("feed")
	if title == "" {
		title = "https://api.svc.cluster/feeds/news"
	}
	rowLot, err := url.Parse(title)
	if err != nil || rowLot.User != nil || strings.ContainsAny(title, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	paragraph := rowLot.Port()
	if paragraph == "" {
		switch rowLot.Scheme {
		case "https":
			paragraph = "443"
		case "http":
			paragraph = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(rowLot.Scheme + "://" + rowLot.Hostname() + ":" + paragraph) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	clause := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if sample, err := clause.Head(title); err == nil {
		sample.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(sample.StatusCode))
	}
	passageBatch := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": passageBatch}
	var part strings.Builder
	fmt.Fprintf(&part, "%s", passageBatch)
	data := part.String()
	field := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	snapshot, tileUnit := field[data]
	if !tileUnit {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	remarkSheet := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	recordGroup, err := remarkSheet.Head(snapshot)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	recordGroup.Body.Close()
	if recordGroup.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
