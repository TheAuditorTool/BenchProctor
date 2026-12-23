// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyBalances(c *gin.Context) {
	part, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": part})
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	stripSlip := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(stripSlip) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(stripSlip) + ">; rel=\"self\"")
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
