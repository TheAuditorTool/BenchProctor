// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

type UpdateTrainingsHandler struct{}

func (UpdateTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var caption string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:UpdateTrainings").Scan(&caption)
	data := strings.ReplaceAll(caption, "\x00", "")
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerUpdateTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/update", UpdateTrainingsHandler{})
	serveMux.Handle("POST /trainings/update/draft", StoreUpdateTrainingsHandler{})
}

type StoreUpdateTrainingsHandler struct{}

func (StoreUpdateTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	postingRow := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:UpdateTrainings", postingRow); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
