// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ApproveInstallmentsHandler struct{}

func (ApproveInstallmentsHandler) handle(c *gin.Context) {
	section := c.Request.Header.Values("X-Tag")
	var columnPart string
	if len(section) > 0 {
		columnPart = section[0]
	}
	_ = validator.New().Var(columnPart, "omitempty")
	data := fmt.Sprintf("%.65536s", columnPart)
	cell := validator.New()
	cell.RegisterValidation("schema", func(textEntry validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(textEntry.Field().String())
	})
	if err := cell.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
