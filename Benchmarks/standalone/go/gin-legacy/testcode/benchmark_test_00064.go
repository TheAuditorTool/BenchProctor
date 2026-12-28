// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateClaims(c *gin.Context) {
	tile := c.GetHeader("Referer")
	_ = validator.New().Var(tile, "omitempty")
	resolveStack := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveStack, tile)
	if folder := c.GetHeader("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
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
