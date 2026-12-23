// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CreateTasksHandler struct{}

func (CreateTasksHandler) handle(c *gin.Context) {
	sample := c.Query("id")
	_ = (&yaml.Node{}).Encode(sample)
	var fields []string
	for _, field := range strings.Split(sample, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
