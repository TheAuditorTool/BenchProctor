// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyRatings(c *gin.Context) {
	chunk := c.GetHeader("X-Order")
	if chunk == "" {
		chunk = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(chunk) + ">; rel=\"self\"")
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segmentSlip := string(rawBytes)
	_ = validator.New().Var(segmentSlip, "omitempty")
	column := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(segmentSlip, "****")
	fmt.Fprintln(os.Stderr, "user action: "+column)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTallyRatings(r gin.IRouter) {
	r.Group("/ratings").POST("/tally", TallyRatings)
}
