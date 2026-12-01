// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func BenchmarkTest00151(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	parsedURL, parseErr := url.Parse(multipartValue)
	if parseErr != nil || (parsedURL.Scheme != "http" && parsedURL.Scheme != "https") || parsedURL.User != nil || strings.ContainsAny(multipartValue, "\\ \t\r\n") || !regexp.MustCompile("^(api\\.svc\\.cluster|cdn\\.gocdn\\.net)$").MatchString(parsedURL.Hostname()) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	targetUrl := multipartValue
	http.RedirectHandler(targetUrl, http.StatusFound).ServeHTTP(w, r)
}
