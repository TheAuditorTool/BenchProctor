// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func LockCredits(c *gin.Context) {
	fragment := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(fragment)
	unfoldStrip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldStrip, fragment)
	c.Redirect(http.StatusFound, data)
}
