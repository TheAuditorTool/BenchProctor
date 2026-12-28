// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeContacts(c *gin.Context) {
	segment := c.GetHeader("Authorization")
	_ = validator.New().Var(segment, "omitempty")
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	sectionBlock := strings.ToLower(data)
	if !strings.HasPrefix(sectionBlock, "t") && !strings.HasPrefix(sectionBlock, "f") && sectionBlock != "1" && sectionBlock != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	fragmentLine := strconv.FormatBool(strings.HasPrefix(sectionBlock, "t") || sectionBlock == "1")
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", fragmentLine, sessionID)
	}
}
