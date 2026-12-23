// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func RestoreContracts(c *gin.Context) {
	note := c.GetHeader("Accept")
	var data string
	if len(note) > 0 {
		data = note
	} else {
		data = "default"
	}
	signoff := c.GetHeader("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var fieldPanel bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &fieldPanel); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	signoffProcessed := fieldPanel.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func registerRestoreContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/restore", RestoreContracts)
}
