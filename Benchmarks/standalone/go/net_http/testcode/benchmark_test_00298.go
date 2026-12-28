// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
)

type ReviewDepositsHandler struct{}

func (ReviewDepositsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	passage := r.Header.Get("X-Feed")
	if passage == "" {
		passage = "https://api.svc.cluster/feeds/news"
	}
	fieldLine, err := url.Parse(passage)
	if err != nil || fieldLine.User != nil || strings.ContainsAny(passage, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	memo := fieldLine.Port()
	if memo == "" {
		switch fieldLine.Scheme {
		case "https":
			memo = "443"
		case "http":
			memo = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(fieldLine.Scheme + "://" + fieldLine.Hostname() + ":" + memo) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	slot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if strip, err := slot.Head(passage); err == nil {
		strip.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(strip.StatusCode))
	}
	passageStrip := r.Header.Get("X-Forwarded-Host")
	subject := strings.Split(passageStrip, ",")
	data := strings.Join(subject, " ")
	item := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(item, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewDeposits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /deposits/review", ReviewDepositsHandler{})
}
