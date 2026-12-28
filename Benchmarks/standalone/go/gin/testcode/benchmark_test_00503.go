// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RankKits(c *gin.Context) {
	topic, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	contentPanel := string(topic)
	data := strings.TrimFunc(contentPanel, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	block := c.GetHeader("X-Compact")
	if block == "" {
		block = "false"
	}
	portion := strings.ToLower(block)
	if !strings.HasPrefix(portion, "t") && !strings.HasPrefix(portion, "f") && portion != "1" && portion != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	column := strconv.FormatBool(strings.HasPrefix(portion, "t") || portion == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(column) + ">; rel=\"self\"")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
