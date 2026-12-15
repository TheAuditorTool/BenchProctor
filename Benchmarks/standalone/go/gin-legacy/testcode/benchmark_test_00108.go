// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func LockDeposits(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(fieldValue)
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerLockDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/lock", LockDeposits)
}
