// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func CreateCarts(c *gin.Context) {
	passage := c.GetHeader("X-Locale")
	if passage == "" {
		passage = "en_US"
	}
	draftEntry := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !draftEntry.MatchString(passage) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", passage)
	topic := c.GetHeader("X-Forwarded-Host")
	var itemStack []string
	for _, field := range strings.Split(topic, ",") {
		if field != "" {
			itemStack = append(itemStack, field)
		}
	}
	data := strings.Join(itemStack, ",")
	clauseSheet := strings.ToLower(data)
	if !strings.HasPrefix(clauseSheet, "t") && !strings.HasPrefix(clauseSheet, "f") && clauseSheet != "1" && clauseSheet != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	cardItem := strconv.FormatBool(strings.HasPrefix(clauseSheet, "t") || clauseSheet == "1")
	if err := redisClient.Set(context.Background(), "partner_note", cardItem, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
