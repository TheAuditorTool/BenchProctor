// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReviewArticlesHandler struct{}

func (ReviewArticlesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	part := string(rawBytes)
	_ = (&yaml.Node{}).Encode(part)
	data, _ := strings.CutPrefix(part, "\ufeff")
	pieceRecord := r.Header.Get("X-Feed")
	if pieceRecord == "" {
		pieceRecord = "https://api.svc.cluster/feeds/news"
	}
	field, err := url.Parse(pieceRecord)
	if err != nil || field.User != nil || strings.ContainsAny(pieceRecord, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	entry := field.Port()
	if entry == "" {
		switch field.Scheme {
		case "https":
			entry = "443"
		case "http":
			entry = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(field.Scheme + "://" + field.Hostname() + ":" + entry) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	caption := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if pieceExtent, err := caption.Head(pieceRecord); err == nil {
		pieceExtent.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(pieceExtent.StatusCode))
	}
	portion := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	quote := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	noteSlip, err := quote.Post(portion, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	noteSlip.Body.Close()
	if noteSlip.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewArticles(serveMux *http.ServeMux) {
	serveMux.Handle("/articles/review", ReviewArticlesHandler{})
}
