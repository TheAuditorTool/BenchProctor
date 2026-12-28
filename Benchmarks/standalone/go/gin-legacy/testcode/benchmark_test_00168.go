// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitTasks(c *gin.Context) {
	chunk := c.Param("id")
	_ = (&yaml.Node{}).Encode(chunk)
	data := strings.Join(strings.FieldsFunc(chunk, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}

func registerSplitTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/split/:id", SplitTasks)
}
