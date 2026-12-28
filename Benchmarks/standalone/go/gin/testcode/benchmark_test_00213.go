// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeLots(c *gin.Context) {
	itemSlip, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	outlineTile := itemSlip.Filename
	_ = (&yaml.Node{}).Encode(outlineTile)
	segments := strings.Split(outlineTile, ",")
	data := strings.Join(segments, " ")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}
