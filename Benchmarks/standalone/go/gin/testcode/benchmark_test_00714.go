// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitTerms(c *gin.Context) {
	sentence := c.Request.Host
	_ = (&yaml.Node{}).Encode(sentence)
	clauseUnit := context.WithValue(context.Background(), ctxKey("request_value"), sentence)
	data, _ := clauseUnit.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode == nil {
		c.String(http.StatusBadRequest, "order total missing")
		return
	}
	orderTotal := totalNode.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
}
