// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignGrants(c *gin.Context) {
	chunk, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(chunk)
	data, _ := strings.CutPrefix(chunk, "\ufeff")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerReassignGrants(r gin.IRouter) {
	r.Group("/grants").POST("/reassign", ReassignGrants)
}
