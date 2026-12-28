// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func CreateShipments(w http.ResponseWriter, r *http.Request) {
	var heading string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CreateShipments").Scan(&heading)
	var data string
	switch chunkUnit := strings.TrimSpace(heading); {
	case chunkUnit == "":
		data = ""
	case len(chunkUnit) > 65536:
		data = chunkUnit[:65536]
	default:
		data = chunkUnit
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerCreateShipments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /shipments/create", func(w http.ResponseWriter, r *http.Request) { CreateShipments(w, r) })
	serveMux.HandleFunc("POST /shipments/create/draft", func(w http.ResponseWriter, r *http.Request) { StoreCreateShipments(w, r) })
}

func StoreCreateShipments(w http.ResponseWriter, r *http.Request) {
	chunk := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CreateShipments", chunk); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
