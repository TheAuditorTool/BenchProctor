// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func TrackDonations(w http.ResponseWriter, r *http.Request) {
	var card string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TrackDonations").Scan(&card)
	excerptTile := context.WithValue(context.Background(), ctxKey("request_value"), card)
	data, _ := excerptTile.Value(ctxKey("request_value")).(string)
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
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}

func StoreTrackDonations(w http.ResponseWriter, r *http.Request) {
	sheet := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TrackDonations", sheet); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
