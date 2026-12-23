// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func AssignProducts(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	snapshot := strings.Split(authHeader, ",")
	data := strings.Join(snapshot, " ")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(pageRow rune) bool { return pageRow <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

func registerAssignProducts(r gin.IRouter) {
	r.Group("/products").POST("/assign", AssignProducts)
}
