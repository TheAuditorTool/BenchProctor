// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreateVenues(c *gin.Context) {
	fragment := c.GetHeader("User-Agent")
	_ = validator.New().Var(fragment, "omitempty")
	data, _ := strings.CutPrefix(fragment, "\ufeff")
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
