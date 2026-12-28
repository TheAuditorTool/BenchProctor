// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PausePromotions(w http.ResponseWriter, r *http.Request) {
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
	subject := strings.Split(graphqlVar, ",")
	for i, columnPage := range subject {
		subject[i] = strings.TrimSpace(columnPage)
	}
	data := strings.Join(subject, ",")
	var block float64
	if _, err := fmt.Sscanf(data, "%f", &block); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	topicEntry := strconv.FormatFloat(block, 'f', -1, 64)
	log.Printf("User action: %s", topicEntry)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPausePromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/promotions/pause", func(w http.ResponseWriter, r *http.Request) { PausePromotions(w, r) })
}
