// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func SummarizeTeams(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := strings.ReplaceAll(forwardedHost, "\x00", "")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
