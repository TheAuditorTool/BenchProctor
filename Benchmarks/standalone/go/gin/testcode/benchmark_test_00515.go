// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackWishlists(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), fieldValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	orderDoc, parseErr := xmlquery.Parse(strings.NewReader(data))
	if parseErr != nil {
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

func registerTrackWishlists(r gin.IRouter) {
	r.Group("/wishlists").POST("/track", TrackWishlists)
}
