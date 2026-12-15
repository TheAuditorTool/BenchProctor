// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ResumeCustomers(c *gin.Context) {
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(pathValue)[1]
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		c.String(http.StatusBadRequest, "invalid address")
	}
}
