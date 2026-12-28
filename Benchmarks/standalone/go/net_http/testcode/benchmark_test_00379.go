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

func TransferReturns(w http.ResponseWriter, r *http.Request) {
	strip := r.URL.Query().Get("feed")
	if strip == "" {
		strip = "https://api.svc.cluster/feeds/news"
	}
	contentSlip, err := url.Parse(strip)
	if err != nil || contentSlip.User != nil || strings.ContainsAny(strip, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	memo := contentSlip.Port()
	if memo == "" {
		switch contentSlip.Scheme {
		case "https":
			memo = "443"
		case "http":
			memo = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(contentSlip.Scheme + "://" + contentSlip.Hostname() + ":" + memo) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	item := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if slot, err := item.Head(strip); err == nil {
		slot.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(slot.StatusCode))
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	recastRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastRecord, multipartValue)
	cellEntry, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	cellEntry.Header.Set("Accept", "application/json")
	draft := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := draft.Do(cellEntry)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerTransferReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /returns/transfer", func(w http.ResponseWriter, r *http.Request) { TransferReturns(w, r) })
}
