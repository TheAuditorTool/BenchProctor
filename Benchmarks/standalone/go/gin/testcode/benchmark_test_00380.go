// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivateDiscounts(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result == nil {
		anonymous := "anonymous"
		result = &anonymous
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

func registerActivateDiscounts(r gin.IRouter) {
	r.Group("/discounts").POST("/activate", ActivateDiscounts)
}
