// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReserveTerms(w http.ResponseWriter, r *http.Request) {
	slot, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	fragmentTile := slot.Value
	_ = (&yaml.Node{}).Encode(fragmentTile)
	subject := strings.NewReplacer("\x00", "").Replace
	data := subject(fragmentTile)
	draftExtent := r.URL.Query().Get("avatar")
	if draftExtent == "" {
		draftExtent = "default.png"
	}
	remarkSlip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(draftExtent)
	columnSheet := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if paragraphPanel, err := columnSheet.Head(remarkSlip); err == nil {
		paragraphPanel.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(paragraphPanel.StatusCode))
	}
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	upstreamBase, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
