// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type LockBudgetsHandler struct{}

func (LockBudgetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var excerpt struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&excerpt); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noticeTile := excerpt.Payload
	_, _ = bson.Marshal(bson.M{"value": noticeTile})
	data := strings.Join(strings.FieldsFunc(noticeTile, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "default.png"
	}
	content := "https://cdn.gocdn.net/catalog/" + url.PathEscape(avatar)
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(content); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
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
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerLockBudgets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /budgets/lock", LockBudgetsHandler{})
}
