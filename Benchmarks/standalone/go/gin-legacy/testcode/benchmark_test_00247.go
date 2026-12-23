// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReserveLocations(c *gin.Context) {
	snapshot, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptGroup := string(snapshot)
	title := strings.Split(excerptGroup, ",")
	data := strings.Join(title, " ")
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
