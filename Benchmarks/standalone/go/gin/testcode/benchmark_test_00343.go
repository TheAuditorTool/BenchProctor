// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewUnits(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	data, _ := strings.CutPrefix(graphqlVar, "\ufeff")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
