// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitLessons(c *gin.Context) {
	clause := c.DefaultQuery("locale", "en_US")
	noteSheet := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !noteSheet.MatchString(clause) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(clause) + ">; rel=\"self\"")
	snapshot := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": snapshot})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(snapshot)[1]
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
