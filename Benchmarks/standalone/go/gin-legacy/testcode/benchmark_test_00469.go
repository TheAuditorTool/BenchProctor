// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RestoreLeads(c *gin.Context) {
	slot := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": slot}
	settleItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(settleItem, slot)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
