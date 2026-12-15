// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func NotifyAgreements(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	var data string
	if len(nestedValue) > 0 {
		data = nestedValue
	} else {
		data = "default"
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

func registerNotifyAgreements(r gin.IRouter) {
	r.Group("/agreements").POST("/notify", NotifyAgreements)
}
