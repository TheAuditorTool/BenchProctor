// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferPrograms(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), jsonValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
