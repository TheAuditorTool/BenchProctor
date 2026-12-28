// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"
	"net/url"
	"regexp"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchiveClinics(c *gin.Context) {
	chunk := c.PostForm("field")
	_ = validator.New().Var(chunk, "omitempty")
	data, _ := url.QueryUnescape(chunk)
	panelSlip := c.DefaultQuery("channel", "retail")
	portion := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !portion.MatchString(panelSlip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(panelSlip) + ">; rel=\"self\"")
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
