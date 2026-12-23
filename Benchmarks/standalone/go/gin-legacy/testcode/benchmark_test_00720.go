// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PrioritizeEstimates(c *gin.Context) {
	title := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(title)
	data := title
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
