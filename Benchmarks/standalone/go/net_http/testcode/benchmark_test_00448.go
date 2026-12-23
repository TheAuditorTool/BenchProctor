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

type ReopenTeamsHandler struct{}

func (ReopenTeamsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var elementStrip string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReopenTeams").Scan(&elementStrip)
	adaptBlock := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptBlock, elementStrip)
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
	portion, err := url.Parse(avatar)
	if err != nil || portion.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	subject := portion.Port()
	if subject == "" {
		switch portion.Scheme {
		case "https":
			subject = "443"
		case "http":
			subject = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(portion.Scheme + "://" + portion.Hostname() + ":" + subject) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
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
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	outline, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	paragraphGroup, err := net.Dial("tcp", net.JoinHostPort(outline.Hostname(), "80"))
	if err == nil {
		defer paragraphGroup.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenTeams(serveMux *http.ServeMux) {
	serveMux.Handle("POST /teams/reopen", ReopenTeamsHandler{})
	serveMux.Handle("POST /teams/reopen/draft", StoreReopenTeamsHandler{})
}

type StoreReopenTeamsHandler struct{}

func (StoreReopenTeamsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	content := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReopenTeams", content); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
