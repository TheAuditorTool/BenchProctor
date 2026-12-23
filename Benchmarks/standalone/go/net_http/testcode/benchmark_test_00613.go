// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"
)

func ListReservations(w http.ResponseWriter, r *http.Request) {
	var block string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ListReservations").Scan(&block)
	sentencePart := strings.Split(block, ",")
	for i, element := range sentencePart {
		sentencePart[i] = strings.TrimSpace(element)
	}
	data := strings.Join(sentencePart, ",")
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func StoreListReservations(w http.ResponseWriter, r *http.Request) {
	summary := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ListReservations", summary); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
