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

func RescheduleTimesheets(c *gin.Context) {
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", pathValue)
	data := relayBuilder.String()
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
