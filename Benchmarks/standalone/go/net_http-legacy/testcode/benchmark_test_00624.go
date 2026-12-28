// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func RescheduleAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var portion struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&portion); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cardRecord := portion.Item.Value
	_ = jwt.MapClaims{"value": cardRecord}
	var data string
	if len(cardRecord) > 0 {
		data = cardRecord
	} else {
		data = "default"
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerRescheduleAppointments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/appointments/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleAppointments(w, r) })
}
