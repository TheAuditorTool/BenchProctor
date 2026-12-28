// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockDevices(c *gin.Context) {
	phrase := c.GetHeader("X-Channel")
	if phrase == "" {
		phrase = "retail"
	}
	contentLeaf := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !contentLeaf.MatchString(phrase) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(phrase) + ">; rel=\"self\"")
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var draft strings.Builder
	fmt.Fprintf(&draft, "%s", forwardedHost)
	data := draft.String()
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
