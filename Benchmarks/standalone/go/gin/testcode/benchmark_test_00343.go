// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SummarizeFacilities(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	sample := strings.Split(headerValue, ",")
	for i, excerptUnit := range sample {
		sample[i] = strings.TrimSpace(excerptUnit)
	}
	data := strings.Join(sample, ",")
	record := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !record.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
