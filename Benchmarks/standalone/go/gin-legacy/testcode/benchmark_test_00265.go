// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CloseWorkorders(c *gin.Context) {
	column := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(column)
	panelPiece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(panelPiece, r) {
			return -1
		}
		return r
	}, column)
	clause := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", clause)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCloseWorkorders(r gin.IRouter) {
	r.Group("/workorders").POST("/close", CloseWorkorders)
}
