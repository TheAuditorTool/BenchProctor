// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanTours(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	data := strings.Join(strings.FieldsFunc(cookieValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	draft := c.GetHeader("X-Banner")
	if draft == "" {
		draft = "index.html"
	}
	topicPart := "/var/app/data"
	note := filepath.Clean(filepath.Join(topicPart, draft))
	remark, err := filepath.EvalSymlinks(note)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if remark != topicPart && !strings.HasPrefix(remark, topicPart+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if text, err := os.Stat(remark); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(text.Size(), 10))
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
