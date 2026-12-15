// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type TallyTenantsHandler struct{}

func (TallyTenantsHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), refererValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
