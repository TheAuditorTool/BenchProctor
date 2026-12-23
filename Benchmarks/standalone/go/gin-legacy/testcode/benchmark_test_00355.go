// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveVouchers(c *gin.Context) {
	section, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(section)
	data, _ := strings.CutPrefix(section, "\ufeff")
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
