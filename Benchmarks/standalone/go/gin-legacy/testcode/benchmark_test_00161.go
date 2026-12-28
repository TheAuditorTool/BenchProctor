// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PriceTrainings(c *gin.Context) {
	slot := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(slot)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(slot)[1]
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	if reportPage == nil {
		reportPage = reportPages.Lookup("daily")
	}
	var pageBuf bytes.Buffer
	if err := reportPage.Execute(&pageBuf, nil); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", pageBuf.Bytes())
}
