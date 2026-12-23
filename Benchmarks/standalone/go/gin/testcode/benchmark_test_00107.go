// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenPrescriptions(c *gin.Context) {
	var cell struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&cell)
	remarkUnit := cell.Variables["input"]
	var data string
	switch paragraph := strings.TrimSpace(remarkUnit); {
	case paragraph == "":
		data = ""
	case len(paragraph) > 65536:
		data = paragraph[:65536]
	default:
		data = paragraph
	}
	detail := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !detail.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
