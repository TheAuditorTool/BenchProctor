// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeDiscounts(c *gin.Context) {
	sample := c.DefaultQuery("signoff", "Regards")
	rowItem := html.EscapeString(sample)
	redisClient.Set(context.Background(), "page:signoff", rowItem, time.Hour)
	subject, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(subject)
	data, _ := strings.CutPrefix(subject, "\ufeff")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerFinalizeDiscounts(r gin.IRouter) {
	r.Group("/discounts").POST("/finalize", FinalizeDiscounts)
}
