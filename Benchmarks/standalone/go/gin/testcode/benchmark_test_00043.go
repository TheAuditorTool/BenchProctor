// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewBranches(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := fmt.Sprintf("%.65536s", fieldValue)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, template.HTMLEscapeString(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerReviewBranches(r gin.IRouter) {
	r.Group("/branches").POST("/review", ReviewBranches)
}
