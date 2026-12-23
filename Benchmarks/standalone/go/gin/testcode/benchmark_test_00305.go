// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func SplitLeads(c *gin.Context) {
	summary := c.GetHeader("Accept")
	data := strings.TrimFunc(summary, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	phraseRow := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !phraseRow.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
