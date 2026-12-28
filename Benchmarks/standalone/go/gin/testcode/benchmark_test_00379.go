// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"html/template"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReschedulePlansHandler struct{}

func (ReschedulePlansHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(graphqlVar)[1]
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
