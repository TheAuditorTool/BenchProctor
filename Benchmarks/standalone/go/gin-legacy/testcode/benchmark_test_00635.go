// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RescheduleEvents(c *gin.Context) {
	remark := c.GetHeader("Origin")
	_ = validator.New().Var(remark, "omitempty")
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	excerptGroup := validator.New()
	excerptGroup.RegisterValidation("schema", func(text validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(text.Field().String())
	})
	if err := excerptGroup.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}

func registerRescheduleEvents(r gin.IRouter) {
	r.Group("/events").POST("/reschedule", RescheduleEvents)
}
