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

func AssignProjects(w http.ResponseWriter, r *http.Request) {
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
	sheetPiece := caption.Payload
	_ = jwt.MapClaims{"value": sheetPiece}
	part := strings.Split(sheetPiece, ",")
	for i, field := range part {
		part[i] = strings.TrimSpace(field)
	}
	data := strings.Join(part, ",")
	portion := r.URL.Query().Get("sheet")
	if portion == "" {
		portion = "spring"
	}
	quote := "https://cdn.gocdn.net/catalog/" + url.PathEscape(portion)
	entryRecord := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if blockPanel, err := entryRecord.Head(quote); err == nil {
		blockPanel.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(blockPanel.StatusCode))
	}
	phrasePanel := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, phrasePanel, nil)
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
