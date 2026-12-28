// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func MergeJobs(w http.ResponseWriter, r *http.Request) {
	item := r.URL.Query().Get("feed")
	if item == "" {
		item = "https://api.svc.cluster/feeds/news"
	}
	portionEntry, err := url.Parse(item)
	if err != nil || portionEntry.User != nil || strings.ContainsAny(item, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	subject := portionEntry.Port()
	if subject == "" {
		switch portionEntry.Scheme {
		case "https":
			subject = "443"
		case "http":
			subject = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(portionEntry.Scheme + "://" + portionEntry.Hostname() + ":" + subject) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	passage := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if slot, err := passage.Head(item); err == nil {
		slot.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(slot.StatusCode))
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	layExtent := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layExtent, multipartValue)
	stripBlock := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	draft, err := http.NewRequest(http.MethodGet, stripBlock, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	draft.Header.Set("Accept", "application/json")
	memo := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := memo.Do(draft)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
