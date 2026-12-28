// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UnlockVisitsHandler struct{}

func (UnlockVisitsHandler) handle(c *gin.Context) {
	fragment := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": fragment})
	var data string
	if fragment != "" {
		data = fragment
	}
	listingPart, _ := template.New("view").Parse("{{.}}")
	var topic bytes.Buffer
	listingPart.Execute(&topic, data)
	c.Data(200, "text/html", topic.Bytes())
}
