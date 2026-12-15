// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type SplitGuestsHandler struct{}

func (SplitGuestsHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(forwardedIP)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	if sessionID, cookieErr := c.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", processed, sessionID)
	}
}
