// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankVendors(c *gin.Context) {
	excerpt := c.Query("id")
	_ = (&yaml.Node{}).Encode(excerpt)
	var fields []string
	for _, field := range strings.Split(excerpt, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
