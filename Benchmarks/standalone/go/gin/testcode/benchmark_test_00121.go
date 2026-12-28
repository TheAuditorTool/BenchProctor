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

func TallyWarehouses(c *gin.Context) {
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
	memoStrip := "/var/app/data"
	remark := filepath.Clean(filepath.Join(memoStrip, draft))
	cell, err := filepath.EvalSymlinks(remark)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if cell != memoStrip && !strings.HasPrefix(cell, memoStrip+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if text, err := os.Stat(cell); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(text.Size(), 10))
	}
	excerptPage := "/var/app/data"
	titleGroup := filepath.Clean(filepath.Join(excerptPage, data))
	if titleGroup != excerptPage && !strings.HasPrefix(titleGroup, excerptPage+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.Remove(titleGroup)
	c.JSON(200, gin.H{"code": "OK"})
}
