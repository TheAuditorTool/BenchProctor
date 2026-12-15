// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchivePromotions(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	var fields []string
	for _, field := range strings.Split(fieldValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
