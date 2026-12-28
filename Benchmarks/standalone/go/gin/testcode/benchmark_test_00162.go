// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenPeriods(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	signoff := c.DefaultQuery("signoff", "Regards")
	var row bytes.Buffer
	stripSlip := []byte(signoff)
	if err := renderer.New().Render(&row, stripSlip, parser.New().Parse(stripSlip)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	remark := row.String()
	redisClient.Set(context.Background(), "page:signoff", remark, time.Hour)
	var quote bytes.Buffer
	sentenceEntry := []byte(userID)
	if err := renderer.New().Render(&quote, sentenceEntry, parser.New().Parse(sentenceEntry)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := quote.String()
	extentStack := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(extentStack))
}
