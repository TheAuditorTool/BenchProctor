// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewProducts(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var fields []string
	for _, field := range strings.Split(userID, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
