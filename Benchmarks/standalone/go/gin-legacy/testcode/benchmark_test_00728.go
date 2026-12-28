// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CancelEnrollmentsHandler struct{}

func (CancelEnrollmentsHandler) handle(c *gin.Context) {
	segment := c.GetHeader("User-Agent")
	_ = validator.New().Var(segment, "omitempty")
	data, _ := strings.CutPrefix(segment, "\ufeff")
	pieceEntry := validator.New()
	pieceEntry.RegisterValidation("schema", func(blockPart validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(blockPart.Field().String())
	})
	if err := pieceEntry.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
