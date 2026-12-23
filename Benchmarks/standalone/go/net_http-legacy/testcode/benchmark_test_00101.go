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

func SubmitFacilities(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.URL.Query().Get("feed")
	if paragraph == "" {
		paragraph = "https://api.svc.cluster/feeds/news"
	}
	blockPage, err := url.Parse(paragraph)
	if err != nil || blockPage.User != nil || strings.ContainsAny(paragraph, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	sample := blockPage.Port()
	if sample == "" {
		switch blockPage.Scheme {
		case "https":
			sample = "443"
		case "http":
			sample = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(blockPage.Scheme + "://" + blockPage.Hostname() + ":" + sample) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	snapshot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if title, err := snapshot.Head(paragraph); err == nil {
		title.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(title.StatusCode))
	}
	segmentPanel := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": segmentPanel}
	var part strings.Builder
	fmt.Fprintf(&part, "%s", segmentPanel)
	data := part.String()
	field := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	clause, err := field.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	clause.Body.Close()
	if clause.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitFacilities(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/facilities/submit", func(w http.ResponseWriter, r *http.Request) { SubmitFacilities(w, r) })
}
