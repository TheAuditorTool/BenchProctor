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

func BatchSeasons(c *gin.Context) {
	summary := c.DefaultQuery("locale", "en_US")
	listingTile := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !listingTile.MatchString(summary) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(summary) + ">; rel=\"self\"")
	snapshot := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": snapshot})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(snapshot)[1]
	clause := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !clause.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/batch", BatchSeasons)
}
