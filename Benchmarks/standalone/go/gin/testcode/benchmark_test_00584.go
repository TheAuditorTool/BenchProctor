// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitSubscriptions(c *gin.Context) {
	fragment := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(fragment)
	data, err := strconv.Unquote(fragment)
	if err != nil {
		data = fragment
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		c.JSON(http.StatusOK, map[string]string{"name": *result})
	} else {
		c.String(404, "not found")
	}
}

func registerSplitSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/split", SplitSubscriptions)
}
