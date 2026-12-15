// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func ReopenInspections(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = validator.New().Var(jsonValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), jsonValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenInspections(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /inspections/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenInspections(w, r) })
}
