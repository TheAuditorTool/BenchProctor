// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type SplitTasksHandler struct{}

func (SplitTasksHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.Header.Get("X-Landing")
	if piece == "" {
		piece = "home"
	}
	excerptRecord := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	phrasePage, fragmentExtent := excerptRecord[piece]
	if !fragmentExtent {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", phrasePage)
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data, _ := strings.CutPrefix(fieldValue, "\ufeff")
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
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerSplitTasks(serveMux *http.ServeMux) {
	serveMux.Handle("/tasks/split", SplitTasksHandler{})
}
