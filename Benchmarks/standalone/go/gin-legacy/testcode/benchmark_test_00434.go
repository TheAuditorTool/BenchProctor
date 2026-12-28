// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyMilestones(c *gin.Context) {
	page := c.Param("id")
	_ = (&yaml.Node{}).Encode(page)
	remarkGroup := strings.Split(page, ",")
	data := strings.Join(remarkGroup, " ")
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		c.String(http.StatusBadRequest, "invalid address")
		return
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
