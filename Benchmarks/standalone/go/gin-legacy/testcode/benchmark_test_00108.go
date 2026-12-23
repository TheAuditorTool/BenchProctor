// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func UnlockTrips(c *gin.Context) {
	chunk := c.GetHeader("Accept")
	var data string
	if len(chunk) > 0 {
		data = chunk
	} else {
		data = "default"
	}
	signoff := c.GetHeader("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var sheetPanel bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &sheetPanel); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	signoffProcessed := sheetPanel.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
