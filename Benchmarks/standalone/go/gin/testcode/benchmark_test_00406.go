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

func ReassignReservations(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	signoff := c.DefaultQuery("signoff", "Regards")
	var quote bytes.Buffer
	columnPiece := []byte(signoff)
	if err := renderer.New().Render(&quote, columnPiece, parser.New().Parse(columnPiece)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	part := quote.String()
	redisClient.Set(context.Background(), "page:signoff", part, time.Hour)
	remark := "<div>" + userID + "</div>"
	c.Data(200, "text/html", []byte(remark))
}
