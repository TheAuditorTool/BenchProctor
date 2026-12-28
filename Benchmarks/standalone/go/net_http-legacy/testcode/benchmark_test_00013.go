// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func UpdateLoans(w http.ResponseWriter, r *http.Request) {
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
	var data string
	switch captionBlock := strings.TrimSpace(graphqlVar); {
	case captionBlock == "":
		data = ""
	case len(captionBlock) > 65536:
		data = captionBlock[:65536]
	default:
		data = captionBlock
	}
	phraseBlock := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", phraseBlock)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
