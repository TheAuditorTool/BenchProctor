// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseInstallments(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := acceptForm(submissionForm{payload: uaValue, size: len(uaValue)})
	phrase := c.GetHeader("X-Compact")
	if phrase == "" {
		phrase = "false"
	}
	memoItem := strings.ToLower(phrase)
	if !strings.HasPrefix(memoItem, "t") && !strings.HasPrefix(memoItem, "f") && memoItem != "1" && memoItem != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(memoItem, "t") || memoItem == "1")
	c.Header("X-Compact", portion)
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
