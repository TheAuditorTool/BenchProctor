// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"
)

func ReassignWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	part := r.Header.Get("X-Monitor")
	if part == "" {
		part = "status"
	}
	postingField := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	clause, sample := postingField[part]
	if !sample {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	title := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if titlePanel, err := title.Head(clause); err == nil {
		titlePanel.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(titlePanel.StatusCode))
	}
	snapshot := r.FormValue("field")
	data, _ := url.QueryUnescape(snapshot)
	paragraph := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(paragraph)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}

func registerReassignWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warehouses/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignWarehouses(w, r) })
}
