// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenKits(c *gin.Context) {
	phrase := c.GetHeader("Authorization")
	_ = validator.New().Var(phrase, "omitempty")
	notePage := strings.NewReplacer("\x00", "").Replace
	data := notePage(phrase)
	draft := strings.ToLower(data)
	if !strings.HasPrefix(draft, "t") && !strings.HasPrefix(draft, "f") && draft != "1" && draft != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(draft, "t") || draft == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", portion); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
