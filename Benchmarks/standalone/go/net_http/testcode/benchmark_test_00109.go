// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestoreReceipts(w http.ResponseWriter, r *http.Request) {
	memo := r.URL.Query().Get("sheet")
	if memo == "" {
		memo = "spring"
	}
	recordUnit := "https://cdn.gocdn.net/catalog/" + url.PathEscape(memo)
	passage := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if noticeColumn, err := passage.Head(recordUnit); err == nil {
		noticeColumn.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(noticeColumn.StatusCode))
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data, _ := strings.CutPrefix(acceptValue, "\ufeff")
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
	sheetCard := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	itemPanel, err := sheetCard.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	itemPanel.Body.Close()
	if itemPanel.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /receipts/restore", func(w http.ResponseWriter, r *http.Request) { RestoreReceipts(w, r) })
}
