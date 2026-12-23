// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type RatePayoutsHandler struct{}

func (RatePayoutsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var passageBatch struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&passageBatch); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	part := passageBatch.Payload
	_ = jwt.MapClaims{"value": part}
	var title []string
	for _, paragraph := range strings.Split(part, ",") {
		if paragraph != "" {
			title = append(title, paragraph)
		}
	}
	data := strings.Join(title, ",")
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	dialURL, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	conn, err := net.Dial("tcp", net.JoinHostPort(dialURL.Hostname(), "80"))
	if err == nil {
		defer conn.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRatePayouts(serveMux *http.ServeMux) {
	serveMux.Handle("/payouts/rate", RatePayoutsHandler{})
}
