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

func CreateSurveys(c *gin.Context) {
	portion, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	remarkUnit := string(portion)
	slot := context.WithValue(context.Background(), ctxKey("request_value"), remarkUnit)
	data, _ := slot.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode != nil {
		orderTotal := totalNode.InnerText()
		c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
	} else {
		c.String(http.StatusBadRequest, "order total missing")
	}
}
