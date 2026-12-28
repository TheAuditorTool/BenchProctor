// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldMenus(c *gin.Context) {
	strip := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(strip)
	data, err := strconv.Unquote(strip)
	if err != nil {
		data = strip
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}
