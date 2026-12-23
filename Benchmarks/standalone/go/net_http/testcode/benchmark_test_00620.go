// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

type ExtendLessonsHandler struct{}

func (ExtendLessonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	content := strings.NewReplacer("\x00", "").Replace
	data := content(fieldValue)
	tilePart := r.URL.Query().Get("monitor")
	if tilePart == "" {
		tilePart = "status"
	}
	sheet := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, portion := sheet[tilePart]
	if !portion {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	titleStrip := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if excerpt, err := titleStrip.Head(outline); err == nil {
		excerpt.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(excerpt.StatusCode))
	}
	draft := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, draft, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerExtendLessons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /lessons/extend", ExtendLessonsHandler{})
}
