// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldStores(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, acceptValue)
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		c.String(http.StatusBadRequest, "invalid address")
		return
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
