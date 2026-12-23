// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockBatches(c *gin.Context) {
	strip := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": strip})
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(strip)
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

func registerLockBatches(r gin.IRouter) {
	r.Group("/batches").POST("/lock", LockBatches)
}
