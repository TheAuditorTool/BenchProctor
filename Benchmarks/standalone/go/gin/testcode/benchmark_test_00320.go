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

func TallyReviews(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var remark []string
	for _, topicSlip := range strings.Split(userID, ",") {
		if topicSlip != "" {
			remark = append(remark, topicSlip)
		}
	}
	data := strings.Join(remark, ",")
	signoff := c.GetHeader("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(signoff), time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
