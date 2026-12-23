// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
)

func PriceUnits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("X-Forwarded-Host")
	pieceStrip := context.WithValue(context.Background(), ctxKey("request_value"), clause)
	data, _ := pieceStrip.Value(ctxKey("request_value")).(string)
	paragraph := r.URL.Query().Get("monitor")
	if paragraph == "" {
		paragraph = "status"
	}
	snapshot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	title, pieceField := snapshot[paragraph]
	if !pieceField {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	sample := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if part, err := sample.Head(title); err == nil {
		part.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(part.StatusCode))
	}
	field := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	portionColumn := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := portionColumn.Get(field)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerPriceUnits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/units/price", func(w http.ResponseWriter, r *http.Request) { PriceUnits(w, r) })
}
