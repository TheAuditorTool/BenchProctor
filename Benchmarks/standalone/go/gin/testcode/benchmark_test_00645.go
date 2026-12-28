// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyEstimates(c *gin.Context) {
	itemSlip := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": itemSlip})
	data, _ := strings.CutPrefix(itemSlip, "\ufeff")
	elementEntry := c.GetHeader("X-Direction")
	if elementEntry == "" {
		elementEntry = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(elementEntry) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(elementEntry) + ">; rel=\"self\"")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
