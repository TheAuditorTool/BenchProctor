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

func MergeDonations(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	data := strings.TrimFunc(cookieValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
