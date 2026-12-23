// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PauseAccounts(c *gin.Context) {
	heading, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": heading})
	var data string
	if len(heading) > 0 {
		data = heading
	} else {
		data = "default"
	}
	excerptBlock := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(excerptBlock) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(excerptBlock) + ">; rel=\"self\"")
	part := filepath.Join("/var/app/data", filepath.Base(data))
	os.WriteFile(part, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
