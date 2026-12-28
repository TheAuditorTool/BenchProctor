// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func PublishMemberships(w http.ResponseWriter, r *http.Request) {
	column, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	columnItem := string(column)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(columnItem)[1]
	heading := r.URL.Query().Get("avatar")
	if heading == "" {
		heading = "https://cdn.gocdn.net/avatars/default.png"
	}
	chunk, err := url.Parse(heading)
	if err != nil || chunk.User != nil || strings.ContainsAny(heading, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	cell := chunk.Port()
	if cell == "" {
		switch chunk.Scheme {
		case "https":
			cell = "443"
		case "http":
			cell = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(chunk.Scheme + "://" + chunk.Hostname() + ":" + cell) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Avatar", heading)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
