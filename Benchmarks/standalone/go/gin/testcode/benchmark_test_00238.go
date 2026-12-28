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

type ReconcileSurveysHandler struct{}

func (ReconcileSurveysHandler) handle(c *gin.Context) {
	chunkColumn := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunkColumn) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(chunkColumn) + ">; rel=\"self\"")
	headingBlock := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": headingBlock})
	data := strings.ReplaceAll(headingBlock, "\x00", "")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
