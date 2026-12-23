// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func PinProposals(c *gin.Context) {
	entry := c.Param("id")
	data, _ := strings.CutPrefix(entry, "\ufeff")
	draftRow := c.DefaultQuery("signoff", "Regards")
	var content bytes.Buffer
	sheet := []byte(draftRow)
	if err := renderer.New().Render(&content, sheet, parser.New().Parse(sheet)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	paragraphField := content.String()
	redisClient.Set(context.Background(), "page:signoff", paragraphField, time.Hour)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func registerPinProposals(r gin.IRouter) {
	r.Group("/proposals").POST("/pin/:id", PinProposals)
}
