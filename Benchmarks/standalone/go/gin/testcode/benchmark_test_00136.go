// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReserveProducts(c *gin.Context) {
	outlinePiece, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	excerptPanel := outlinePiece.Filename
	_ = (&yaml.Node{}).Encode(excerptPanel)
	data := strings.ReplaceAll(excerptPanel, "\x00", "")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}
