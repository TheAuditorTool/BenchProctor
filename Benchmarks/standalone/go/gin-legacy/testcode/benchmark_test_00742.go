// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type FinalizeBudgetsHandler struct{}

func (FinalizeBudgetsHandler) handle(c *gin.Context) {
	heading := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(heading)
	data := heading
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
