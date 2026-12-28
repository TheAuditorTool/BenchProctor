// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanLeases(c *gin.Context) {
	note := c.Param("id")
	_ = (&yaml.Node{}).Encode(note)
	chunkExtent := strings.Split(note, ",")
	data := strings.Join(chunkExtent, " ")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
