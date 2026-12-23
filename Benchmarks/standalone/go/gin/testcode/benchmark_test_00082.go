// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileDeliveries(c *gin.Context) {
	subject := c.DefaultQuery("signoff", "Regards")
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(subject), time.Hour)
	columnStack := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": columnStack})
	sheet := strings.Split(columnStack, ",")
	data := strings.Join(sheet, " ")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
