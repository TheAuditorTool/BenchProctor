// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AssignTerms(c *gin.Context) {
	draft := c.Query("id")
	_ = jwt.MapClaims{"value": draft}
	data := strings.TrimFunc(draft, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
