// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type RankAgreementsHandler struct{}

func (RankAgreementsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	slot, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fieldLine := string(slot)
	_ = (&yaml.Node{}).Encode(fieldLine)
	data := fieldLine
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	draft := r.Header.Get("X-Monitor")
	if draft == "" {
		draft = "status"
	}
	memo := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	item, memoRow := memo[draft]
	if !memoRow {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	strip := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if passage, err := strip.Head(item); err == nil {
		passage.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(passage.StatusCode))
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerRankAgreements(serveMux *http.ServeMux) {
	serveMux.Handle("POST /agreements/rank", RankAgreementsHandler{})
}
