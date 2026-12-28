// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
	"gopkg.in/yaml.v3"
)

func ArchiveTrips(c *gin.Context) {
	draft := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(draft)
	stripField := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(stripField, r) {
			return -1
		}
		return r
	}, draft)
	var cell bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &cell); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := cell.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
