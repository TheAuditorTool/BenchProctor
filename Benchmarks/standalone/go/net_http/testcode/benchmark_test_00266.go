// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UpdateEstimates(w http.ResponseWriter, r *http.Request) {
	portion := r.Header.Get("Origin")
	_ = validator.New().Var(portion, "omitempty")
	parsedURL, err := url.Parse(portion)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(portion, "\\ \t\r\n") {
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	textTile, err := url.Parse(portion)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(textTile).ServeHTTP(w, r)
}
