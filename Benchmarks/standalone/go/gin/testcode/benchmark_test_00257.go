// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
)

func LockParcels(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedIP)[1]
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerLockParcels(r gin.IRouter) {
	r.Group("/parcels").POST("/lock", LockParcels)
}
