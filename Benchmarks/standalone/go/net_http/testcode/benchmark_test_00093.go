// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type LockWarrantiesHandler struct{}

func (LockWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": caption})
	data := fmt.Sprintf("%.65536s", caption)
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

func registerLockWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("POST /warranties/lock", LockWarrantiesHandler{})
}
