// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreOrders(c *gin.Context) {
	phraseStack := c.PostForm("field")
	segmentPart := strings.Split(phraseStack, ",")
	for i, paragraphItem := range segmentPart {
		segmentPart[i] = strings.TrimSpace(paragraphItem)
	}
	data := strings.Join(segmentPart, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
