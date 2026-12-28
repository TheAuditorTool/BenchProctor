// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchPrograms(c *gin.Context) {
	fragment := c.GetHeader("Authorization")
	_ = validator.New().Var(fragment, "omitempty")
	data := fragment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	entryUnit := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !entryUnit.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
