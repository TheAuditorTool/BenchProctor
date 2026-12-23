// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendChannels(c *gin.Context) {
	strip := c.Request.Host
	_ = (&yaml.Node{}).Encode(strip)
	itemPart := context.WithValue(context.Background(), ctxKey("request_value"), strip)
	data, _ := itemPart.Value(ctxKey("request_value")).(string)
	field, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var remark []string
	for field.Next() {
		var row string
		if field.Scan(&row) == nil {
			remark = append(remark, row)
		}
	}
	field.Close()
	draftRow, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || draftRow < 0 || draftRow >= len(remark) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	fragment := remark[draftRow]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", fragment).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerExtendChannels(r gin.IRouter) {
	r.Group("/channels").POST("/extend", ExtendChannels)
}
