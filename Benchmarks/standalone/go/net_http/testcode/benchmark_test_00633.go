// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"time"
)

func CreateBenefits(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	var draftBuf bytes.Buffer
	draftBuf.WriteString(graphqlVar)
	data := draftBuf.String()
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateBenefits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /benefits/create", func(w http.ResponseWriter, r *http.Request) { CreateBenefits(w, r) })
}
