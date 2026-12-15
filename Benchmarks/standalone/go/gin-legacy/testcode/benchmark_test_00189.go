// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type DuplicateCategoriesHandler struct{}

func (DuplicateCategoriesHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", cookieValue)
	data := relayBuilder.String()
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		c.String(http.StatusBadRequest, "invalid address")
		return
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
