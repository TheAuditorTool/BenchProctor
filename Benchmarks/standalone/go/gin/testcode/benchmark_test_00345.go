// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html"
	"html/template"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListRegistrations(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var quote []string
	for _, noteStrip := range strings.Split(userID, ",") {
		if noteStrip != "" {
			quote = append(quote, noteStrip)
		}
	}
	data := strings.Join(quote, ",")
	signoff := c.GetHeader("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(signoff), time.Hour)
	processed := html.EscapeString(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
