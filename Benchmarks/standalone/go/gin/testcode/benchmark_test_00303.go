// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateReviews(c *gin.Context) {
	topicColumn := c.DefaultQuery("signoff", "Regards")
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(topicColumn), time.Hour)
	entry := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": entry})
	outline := strings.Split(entry, ",")
	data := strings.Join(outline, " ")
	sheet := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !sheet.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
