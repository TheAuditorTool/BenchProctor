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

func TrackFulfillments(c *gin.Context) {
	page := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(page)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(page)[1]
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	var pageBuf bytes.Buffer
	if err := reportPage.Execute(&pageBuf, nil); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", pageBuf.Bytes())
}

func registerTrackFulfillments(r gin.IRouter) {
	r.Group("/fulfillments").POST("/track", TrackFulfillments)
}
