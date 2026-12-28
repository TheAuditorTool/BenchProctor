// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateEstimates(c *gin.Context) {
	listing := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(listing, "omitempty")
	data := strings.Join(strings.FieldsFunc(listing, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	if reportPage != nil {
		var pageBuf bytes.Buffer
		if err := reportPage.Execute(&pageBuf, nil); err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		c.Data(200, "text/html", pageBuf.Bytes())
	} else {
		c.String(http.StatusNotFound, "unknown report")
	}
}
