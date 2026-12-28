// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type CreateLeadsHandler struct{}

func (CreateLeadsHandler) handle(c *gin.Context) {
	section := c.PostForm("field")
	topicStrip := strings.Split(section, ",")
	for i, element := range topicStrip {
		topicStrip[i] = strings.TrimSpace(element)
	}
	data := strings.Join(topicStrip, ",")
	fragment := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !fragment.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
