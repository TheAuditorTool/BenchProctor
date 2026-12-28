// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func LockReturns(c *gin.Context) {
	var card struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&card); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	chunkStrip := card.Payload
	_ = jwt.MapClaims{"value": chunkStrip}
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(chunkStrip)
	outline := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(outline, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
