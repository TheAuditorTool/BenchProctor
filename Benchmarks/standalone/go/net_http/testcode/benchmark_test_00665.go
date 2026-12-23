// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type NotifyVouchersHandler struct{}

func (NotifyVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(draft)
	data, err := strconv.Unquote(draft)
	if err != nil {
		data = draft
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
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerNotifyVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/notify", NotifyVouchersHandler{})
}
