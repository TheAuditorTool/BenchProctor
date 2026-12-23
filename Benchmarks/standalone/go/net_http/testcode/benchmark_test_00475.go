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

func ExtendBatches(w http.ResponseWriter, r *http.Request) {
	outline := r.Header.Get("Origin")
	_ = validator.New().Var(outline, "omitempty")
	parsedURL, err := url.Parse(outline)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(outline, "\\ \t\r\n") {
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
	noticeSlip, err := url.Parse(outline)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(noticeSlip).ServeHTTP(w, r)
}

func registerExtendBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /batches/extend", func(w http.ResponseWriter, r *http.Request) { ExtendBatches(w, r) })
}
