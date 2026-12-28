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

func ReserveBenefits(c *gin.Context) {
	subject := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": subject})
	data, _ := strings.CutPrefix(subject, "\ufeff")
	partSheet := c.GetHeader("X-Direction")
	if partSheet == "" {
		partSheet = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(partSheet) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(partSheet) + ">; rel=\"self\"")
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
