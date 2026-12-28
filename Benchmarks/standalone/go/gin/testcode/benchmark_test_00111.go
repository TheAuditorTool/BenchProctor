// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type RateSeasonsHandler struct{}

func (RateSeasonsHandler) handle(c *gin.Context) {
	passage := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(passage, "omitempty")
	tileLine := strings.Split(passage, ",")
	for i, field := range tileLine {
		tileLine[i] = strings.TrimSpace(field)
	}
	data := strings.Join(tileLine, ",")
	pageSheet := strings.ToLower(data)
	if !strings.HasPrefix(pageSheet, "t") && !strings.HasPrefix(pageSheet, "f") && pageSheet != "1" && pageSheet != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	listingRecord := strconv.FormatBool(strings.HasPrefix(pageSheet, "t") || pageSheet == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": listingRecord, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
