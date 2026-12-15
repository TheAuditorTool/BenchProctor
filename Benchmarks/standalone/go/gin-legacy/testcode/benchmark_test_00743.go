// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SubmitCustomers(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
