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

func ReassignForecasts(c *gin.Context) {
	page := c.GetHeader("X-Order")
	if page == "" {
		page = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(page) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(page) + ">; rel=\"self\"")
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memoBlock := string(rawBytes)
	_ = validator.New().Var(memoBlock, "omitempty")
	fmt.Fprintln(os.Stderr, "user action: "+memoBlock)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReassignForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/reassign", ReassignForecasts)
}
