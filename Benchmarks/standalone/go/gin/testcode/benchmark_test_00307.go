// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateRatings(c *gin.Context) {
	cell := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": cell})
	panelGroup := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(panelGroup, r) {
			return -1
		}
		return r
	}, cell)
	var content float64
	if _, err := fmt.Sscanf(data, "%f", &content); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	paragraph := strconv.FormatFloat(content, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", paragraph, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
