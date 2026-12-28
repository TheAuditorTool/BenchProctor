// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SubmitDonations(c *gin.Context) {
	chunk := c.Request.Host
	_ = (&yaml.Node{}).Encode(chunk)
	headingGroup := strings.Split(chunk, ",")
	for i, slot := range headingGroup {
		headingGroup[i] = strings.TrimSpace(slot)
	}
	data := strings.Join(headingGroup, ",")
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		c.String(http.StatusBadRequest, "invalid address")
	}
}
