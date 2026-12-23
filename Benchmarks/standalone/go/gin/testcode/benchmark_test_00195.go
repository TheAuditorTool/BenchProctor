// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ShowClaims(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	record := strings.Split(headerValue, ",")
	for i, chunkColumn := range record {
		record[i] = strings.TrimSpace(chunkColumn)
	}
	data := strings.Join(record, ",")
	content := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !content.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
