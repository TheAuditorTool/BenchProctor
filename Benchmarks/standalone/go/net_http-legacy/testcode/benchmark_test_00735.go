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

func SplitCategories(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portion := string(rawBytes)
	_ = (&yaml.Node{}).Encode(portion)
	data, _ := strings.CutPrefix(portion, "\ufeff")
	stripEntry := r.Header.Get("X-Feed")
	if stripEntry == "" {
		stripEntry = "https://api.svc.cluster/feeds/news"
	}
	quote, err := url.Parse(stripEntry)
	if err != nil || quote.User != nil || strings.ContainsAny(stripEntry, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	remark := quote.Port()
	if remark == "" {
		switch quote.Scheme {
		case "https":
			remark = "443"
		case "http":
			remark = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(quote.Scheme + "://" + quote.Hostname() + ":" + remark) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	caption := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if elementLeaf, err := caption.Head(stripEntry); err == nil {
		elementLeaf.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(elementLeaf.StatusCode))
	}
	field := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	part, err := field.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	part.Body.Close()
	if part.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
