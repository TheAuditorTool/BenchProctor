// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type EstimateFulfillmentsHandler struct{}

func (EstimateFulfillmentsHandler) handle(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := strings.Join(strings.FieldsFunc(uaValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		c.String(http.StatusBadRequest, "invalid address")
	}
}
