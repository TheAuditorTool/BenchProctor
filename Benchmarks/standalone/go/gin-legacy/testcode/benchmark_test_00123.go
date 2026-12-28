// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"
	"regexp"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankChannels(c *gin.Context) {
	portion := c.PostForm("field")
	_ = validator.New().Var(portion, "omitempty")
	data, _ := url.QueryUnescape(portion)
	slotExtent := c.DefaultQuery("channel", "retail")
	cell := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !cell.MatchString(slotExtent) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(slotExtent) + ">; rel=\"self\"")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
