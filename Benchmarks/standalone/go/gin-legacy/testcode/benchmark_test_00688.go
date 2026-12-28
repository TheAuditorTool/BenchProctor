// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmRewards(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = jwt.MapClaims{"value": graphqlVar}
	sample := strings.Split(graphqlVar, ",")
	for i, quoteTile := range sample {
		sample[i] = strings.TrimSpace(quoteTile)
	}
	data := strings.Join(sample, ",")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
