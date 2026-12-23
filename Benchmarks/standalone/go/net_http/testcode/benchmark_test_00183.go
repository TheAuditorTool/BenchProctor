// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type ScheduleSubscriptionsHandler struct{}

func (ScheduleSubscriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	outline := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(outline)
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	pageStack := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	sheet, err := pageStack.Post(outline, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	sheet.Body.Close()
	if sheet.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleSubscriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /subscriptions/schedule/{id}", ScheduleSubscriptionsHandler{})
}
