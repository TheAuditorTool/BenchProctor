// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReserveClaimsHandler struct{}

func (ReserveClaimsHandler) handle(c *gin.Context) {
	paragraph := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(paragraph)
	unfoldSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldSheet, paragraph)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(panelLine rune) bool { return panelLine <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Redirect(http.StatusFound, data)
}
