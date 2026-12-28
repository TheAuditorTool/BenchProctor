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

type ReassignCustomersHandler struct{}

func (ReassignCustomersHandler) handle(c *gin.Context) {
	remark := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(remark) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(remark) + ">; rel=\"self\"")
	clauseExtent := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": clauseExtent})
	data := strings.ReplaceAll(clauseExtent, "\x00", "")
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
