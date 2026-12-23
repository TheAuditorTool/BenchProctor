// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ActivateListings(c *gin.Context) {
	chunk, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelPiece := string(chunk)
	data := strings.TrimFunc(panelPiece, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	portion := c.GetHeader("X-Sort")
	if portion == "" {
		portion = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(portion) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", portion)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
