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
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func ShowWishlists(c *gin.Context) {
	entry := c.Param("id")
	data, _ := strings.CutPrefix(entry, "\ufeff")
	panelPage := c.DefaultQuery("signoff", "Regards")
	var outline bytes.Buffer
	sheet := []byte(panelPage)
	if err := renderer.New().Render(&outline, sheet, parser.New().Parse(sheet)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	sectionColumn := outline.String()
	redisClient.Set(context.Background(), "page:signoff", sectionColumn, time.Hour)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
