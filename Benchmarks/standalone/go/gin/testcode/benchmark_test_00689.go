// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type BatchUnitsHandler struct{}

func (BatchUnitsHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": refererValue})
	data := strings.TrimFunc(refererValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if sessionID, cookieErr := c.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
