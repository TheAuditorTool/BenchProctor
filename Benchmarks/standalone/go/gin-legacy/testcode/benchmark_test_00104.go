// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReserveAccounts(c *gin.Context) {
	draft := c.GetHeader("X-Landing")
	if draft == "" {
		draft = "home"
	}
	excerptCard := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	slot, element := excerptCard[draft]
	if !element {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Landing", slot)
	stripField := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(stripField)
	data := strings.ReplaceAll(stripField, "\x00", "")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(elementPiece rune) bool { return elementPiece <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Redirect(http.StatusFound, data)
}
