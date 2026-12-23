// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
)

func ReopenLoans(w http.ResponseWriter, r *http.Request) {
	var subject string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReopenLoans").Scan(&subject)
	layCard := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layCard, subject)
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
	captionExtent, err := url.Parse(avatar)
	if err != nil || captionExtent.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	portion := captionExtent.Port()
	if portion == "" {
		switch captionExtent.Scheme {
		case "https":
			portion = "443"
		case "http":
			portion = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(captionExtent.Scheme + "://" + captionExtent.Hostname() + ":" + portion) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	sheet, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	remarkLot, err := net.Dial("tcp", net.JoinHostPort(sheet.Hostname(), "80"))
	if err == nil {
		defer remarkLot.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenLoans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /loans/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenLoans(w, r) })
	serveMux.HandleFunc("POST /loans/reopen/draft", func(w http.ResponseWriter, r *http.Request) { StoreReopenLoans(w, r) })
}

func StoreReopenLoans(w http.ResponseWriter, r *http.Request) {
	content := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReopenLoans", content); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
