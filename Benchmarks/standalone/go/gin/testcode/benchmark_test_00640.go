// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PrioritizeCampaigns(c *gin.Context) {
	sample := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": sample})
	captionCard := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(captionCard, r) {
			return -1
		}
		return r
	}, sample)
	record := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !record.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
