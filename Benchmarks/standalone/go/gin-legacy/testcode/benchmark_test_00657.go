// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RateGuests(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = jwt.MapClaims{"value": uploadName}
	data := uploadName
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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

func registerRateGuests(r gin.IRouter) {
	r.Group("/guests").POST("/rate", RateGuests)
}
