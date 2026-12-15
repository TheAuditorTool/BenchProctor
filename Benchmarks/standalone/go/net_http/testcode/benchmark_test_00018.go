// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RankGrants(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(acceptValue)
	data := draftBuf.String()
	parsedURL, parseErr := url.Parse(data)
	if parseErr != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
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
	targetUrl := data
	upstreamBase, err := url.Parse(targetUrl)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}

func registerRankGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /grants/rank", func(w http.ResponseWriter, r *http.Request) { RankGrants(w, r) })
}
