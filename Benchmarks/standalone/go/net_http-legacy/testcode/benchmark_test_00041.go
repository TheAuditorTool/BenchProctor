// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/microcosm-cc/bluemonday"
)

func PinRentals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var passage string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinRentals").Scan(&passage)
	data := strings.TrimFunc(passage, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerPinRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rentals/pin", func(w http.ResponseWriter, r *http.Request) { PinRentals(w, r) })
	serveMux.HandleFunc("/rentals/pin/draft", func(w http.ResponseWriter, r *http.Request) { StorePinRentals(w, r) })
}

func StorePinRentals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clausePart := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinRentals", clausePart); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
