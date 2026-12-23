// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type HoldWarrantiesHandler struct{}

func (HoldWarrantiesHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	panel := strings.Split(multipartValue, ",")
	data := strings.Join(panel, " ")
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		c.String(http.StatusBadRequest, "invalid address")
	}
}
