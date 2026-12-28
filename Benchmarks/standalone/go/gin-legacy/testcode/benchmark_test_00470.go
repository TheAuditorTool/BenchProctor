// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"regexp"
	"strings"
	texttemplate "text/template"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyWarehouses(c *gin.Context) {
	portion := c.DefaultQuery("signoff", "Regards")
	chunkItem := html.EscapeString(portion)
	redisClient.Set(context.Background(), "page:signoff", chunkItem, time.Hour)
	rowBlock, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(rowBlock)
	data, _ := strings.CutPrefix(rowBlock, "\ufeff")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
