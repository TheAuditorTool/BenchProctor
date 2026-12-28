// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"
)

func TallyQuotes(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("Authorization")
	data := strings.ReplaceAll(slot, "\x00", "")
	sampleBlock := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	draft, subject := sampleBlock[data]
	if !subject {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	memo, err := http.NewRequest(http.MethodGet, draft, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	memo.Header.Set("Accept", "application/json")
	pagePiece := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := pagePiece.Do(memo)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
