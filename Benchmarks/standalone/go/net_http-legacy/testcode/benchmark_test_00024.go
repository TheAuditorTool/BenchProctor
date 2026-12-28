// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

type RateExpensesHandler struct{}

func (RateExpensesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.Header.Get("X-Feed")
	if portion == "" {
		portion = "https://api.svc.cluster/feeds/news"
	}
	extentGroup, err := url.Parse(portion)
	if err != nil || extentGroup.User != nil || strings.ContainsAny(portion, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	subject := extentGroup.Port()
	if subject == "" {
		switch extentGroup.Scheme {
		case "https":
			subject = "443"
		case "http":
			subject = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(extentGroup.Scheme + "://" + extentGroup.Hostname() + ":" + subject) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request feed=%s", portion)
	memo := r.URL.Query().Get("id")
	var row []string
	for _, sampleLine := range strings.Split(memo, ",") {
		if sampleLine != "" {
			row = append(row, sampleLine)
		}
	}
	data := strings.Join(row, ",")
	piece := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	item, textRecord := piece[data]
	if !textRecord {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(item, http.StatusFound).ServeHTTP(w, r)
}

func registerRateExpenses(serveMux *http.ServeMux) {
	serveMux.Handle("/expenses/rate", RateExpensesHandler{})
}
