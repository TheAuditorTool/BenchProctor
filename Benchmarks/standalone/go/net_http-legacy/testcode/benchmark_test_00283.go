// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

type CreatePickupsHandler struct{}

func (CreatePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(graphqlVar)[1]
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreatePickups(serveMux *http.ServeMux) {
	serveMux.Handle("/pickups/create", CreatePickupsHandler{})
}
