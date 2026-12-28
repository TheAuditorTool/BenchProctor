// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func RescheduleRosters(c *gin.Context) {
	card := c.GetHeader("X-Locale")
	if card == "" {
		card = "en_US"
	}
	stripCard := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !stripCard.MatchString(card) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", card)
	portion := c.GetHeader("X-Forwarded-Host")
	var passage []string
	for _, field := range strings.Split(portion, ",") {
		if field != "" {
			passage = append(passage, field)
		}
	}
	data := strings.Join(passage, ",")
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
