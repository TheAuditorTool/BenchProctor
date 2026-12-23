// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type DetailBatchesHandler struct{}

func (DetailBatchesHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	text := reqBody.Payload
	_ = jwt.MapClaims{"value": text}
	fieldPanel := context.WithValue(context.Background(), ctxKey("request_value"), text)
	data, _ := fieldPanel.Value(ctxKey("request_value")).(string)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
