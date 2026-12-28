// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func FinalizePayouts(c *gin.Context) {
	column := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(column, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(column)[1]
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
