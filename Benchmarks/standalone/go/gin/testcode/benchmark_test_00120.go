// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00120(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	relayPrefix := ""
	if len(uaValue) > 0 {
		relayPrefix = strings.ToLower(uaValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = uaValue
	case "f":
		data = uaValue
	default:
		data = uaValue
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	redisClient.HSet(context.Background(), "session:"+c.GetString("user"), map[string]any{"display_name": processed, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
