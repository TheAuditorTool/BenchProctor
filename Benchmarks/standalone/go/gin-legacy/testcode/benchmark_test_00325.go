// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PublishDepartments(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	var data string
	switch posting := strings.TrimSpace(multipartValue); {
	case posting == "":
		data = ""
	case len(posting) > 65536:
		data = posting[:65536]
	default:
		data = posting
	}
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

func registerPublishDepartments(r gin.IRouter) {
	r.Group("/departments").POST("/publish", PublishDepartments)
}
