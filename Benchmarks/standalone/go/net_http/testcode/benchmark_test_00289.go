// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
)

func TrackPackages(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("X-Feed")
	if slot == "" {
		slot = "https://api.svc.cluster/feeds/news"
	}
	captionStrip, err := url.Parse(slot)
	if err != nil || captionStrip.User != nil || strings.ContainsAny(slot, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	item := captionStrip.Port()
	if item == "" {
		switch captionStrip.Scheme {
		case "https":
			item = "443"
		case "http":
			item = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(captionStrip.Scheme + "://" + captionStrip.Hostname() + ":" + item) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	draft := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if subject, err := draft.Head(slot); err == nil {
		subject.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(subject.StatusCode))
	}
	noticePiece := r.Header.Get("X-Forwarded-Host")
	passage := strings.Split(noticePiece, ",")
	data := strings.Join(passage, " ")
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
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

func registerTrackPackages(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /packages/track", func(w http.ResponseWriter, r *http.Request) { TrackPackages(w, r) })
}
