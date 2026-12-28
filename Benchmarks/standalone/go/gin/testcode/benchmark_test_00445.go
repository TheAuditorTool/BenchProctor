// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeCarriers(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data, err := strconv.Unquote(fieldValue)
	if err != nil {
		data = fieldValue
	}
	strip := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(strip) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
