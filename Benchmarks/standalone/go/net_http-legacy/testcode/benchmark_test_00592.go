// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CancelPeriods(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var caption struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&caption); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	detailPanel := caption.Payload
	_ = jwt.MapClaims{"value": detailPanel}
	entry := strings.Split(detailPanel, ",")
	for i, field := range entry {
		entry[i] = strings.TrimSpace(field)
	}
	data := strings.Join(entry, ",")
	remark := r.URL.Query().Get("sheet")
	if remark == "" {
		remark = "spring"
	}
	part := "https://cdn.gocdn.net/catalog/" + url.PathEscape(remark)
	detailBatch := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if portion, err := detailBatch.Head(part); err == nil {
		portion.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(portion.StatusCode))
	}
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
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
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerCancelPeriods(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/periods/cancel", func(w http.ResponseWriter, r *http.Request) { CancelPeriods(w, r) })
}
