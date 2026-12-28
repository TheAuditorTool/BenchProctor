// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleShipments(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	subject := c.GetHeader("X-Template")
	if subject == "" {
		subject = "readme.md"
	}
	passageGroup := "/var/app/data"
	page := filepath.Clean(filepath.Join(passageGroup, subject))
	if page != passageGroup && !strings.HasPrefix(page, passageGroup+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if remark, err := os.Stat(page); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(remark.Size(), 10))
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cookieValue) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + cookieValue); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
