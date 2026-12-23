// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ExtendAccounts(c *gin.Context) {
	remark := c.GetHeader("Origin")
	_ = validator.New().Var(remark, "omitempty")
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
