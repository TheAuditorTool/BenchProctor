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

type RateLocationsHandler struct{}

func (RateLocationsHandler) handle(c *gin.Context) {
	sentence := c.Query("id")
	_ = (&yaml.Node{}).Encode(sentence)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(sentence)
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
