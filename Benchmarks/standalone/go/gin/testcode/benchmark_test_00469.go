// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyTeams(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": forwardedIP})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(forwardedIP)
	data := draftBuf.String()
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerNotifyTeams(r gin.IRouter) {
	r.Group("/teams").POST("/notify", NotifyTeams)
}
