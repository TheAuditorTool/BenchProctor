// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type CreateJobsHandler struct{}

func (CreateJobsHandler) handle(c *gin.Context) {
	outline := c.GetHeader("X-Custom-Header")
	deriveLeaf := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(deriveLeaf, outline)
	partStrip := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !partStrip.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	entry := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(entry))
}
