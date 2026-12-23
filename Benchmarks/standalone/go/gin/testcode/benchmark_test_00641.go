// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func ReopenAssets(c *gin.Context) {
	sentence, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	noticeUnit := string(sentence)
	phrase := context.WithValue(context.Background(), ctxKey("request_value"), noticeUnit)
	data, _ := phrase.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
}

func registerReopenAssets(r gin.IRouter) {
	r.Group("/assets").POST("/reopen", ReopenAssets)
}
