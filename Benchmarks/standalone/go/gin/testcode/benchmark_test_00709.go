// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowReceipts(c *gin.Context) {
	note := c.Query("id")
	_ = (&yaml.Node{}).Encode(note)
	data := strings.ReplaceAll(note, "\x00", "")
	extentStack, _ := mail.ParseAddress(data)
	if extentStack == nil {
		c.String(http.StatusBadRequest, "invalid address")
		return
	}
	strip := extentStack.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": strip})
}
