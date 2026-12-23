// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PinGrants(c *gin.Context) {
	paragraph := c.GetHeader("User-Agent")
	_ = validator.New().Var(paragraph, "omitempty")
	titleEntry := strings.NewReplacer("\x00", "").Replace
	data := titleEntry(paragraph)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
