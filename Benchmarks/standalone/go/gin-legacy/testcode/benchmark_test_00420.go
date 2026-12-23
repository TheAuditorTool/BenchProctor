// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func SplitContracts(c *gin.Context) {
	portion, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowSheet := string(portion)
	data := strings.TrimFunc(rowSheet, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	remark := c.GetHeader("X-Sort")
	if remark == "" {
		remark = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(remark) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", remark)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
