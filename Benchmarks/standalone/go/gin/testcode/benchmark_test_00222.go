// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SplitOrdersHandler struct{}

func (SplitOrdersHandler) handle(c *gin.Context) {
	passage := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(passage)
	arrangeItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(arrangeItem, passage)
	entrySheet := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !entrySheet.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
