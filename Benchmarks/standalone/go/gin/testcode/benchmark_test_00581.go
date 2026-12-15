// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func DetailCampaigns(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	splitFields := strings.Split(acceptValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	if sessionID, cookieErr := c.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
