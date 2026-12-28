// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type EstimateCouponsHandler struct{}

func (EstimateCouponsHandler) handle(c *gin.Context) {
	subject := c.GetHeader("User-Agent")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, subject)
	quoteField := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !quoteField.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
