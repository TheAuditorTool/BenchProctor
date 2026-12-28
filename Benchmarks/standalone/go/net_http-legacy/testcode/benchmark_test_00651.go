// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func RankPayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = jwt.MapClaims{"value": graphqlVar}
	detail := strings.Split(graphqlVar, ",")
	for i, chunkLine := range detail {
		detail[i] = strings.TrimSpace(chunkLine)
	}
	data := strings.Join(detail, ",")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankPayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/rank", func(w http.ResponseWriter, r *http.Request) { RankPayouts(w, r) })
}
