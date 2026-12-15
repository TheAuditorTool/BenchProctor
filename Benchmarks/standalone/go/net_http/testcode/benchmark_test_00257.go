// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ScheduleContacts(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data, unquoteErr := strconv.Unquote(pathValue)
	if unquoteErr != nil {
		data = pathValue
	}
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
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", targetUrl))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
