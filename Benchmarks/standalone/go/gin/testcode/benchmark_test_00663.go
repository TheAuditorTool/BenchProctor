// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
)

func PauseCourses(c *gin.Context) {
	pathValue := c.Param("id")
	var fields []string
	for _, field := range strings.Split(pathValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	tmpl, _ := template.New("view").Parse("{{.}}")
	var buf bytes.Buffer
	tmpl.Execute(&buf, data)
	c.Data(200, "text/html", buf.Bytes())
}

func registerPauseCourses(r gin.IRouter) {
	r.Group("/courses").POST("/pause/:id", PauseCourses)
}
