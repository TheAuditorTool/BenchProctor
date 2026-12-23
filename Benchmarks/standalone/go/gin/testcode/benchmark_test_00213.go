// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmAllocations(c *gin.Context) {
	content := c.GetHeader("X-Custom-Header")
	arrangeSlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(arrangeSlip, content)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	entryItem := `<input type="text" name="q" value="` + processed + `">`
	c.Data(200, "text/html", []byte(entryItem))
}
