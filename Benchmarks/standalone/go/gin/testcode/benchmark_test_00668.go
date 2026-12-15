// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CancelCustomersHandler struct{}

func (CancelCustomersHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := strings.Join(strings.FieldsFunc(basicUser, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
