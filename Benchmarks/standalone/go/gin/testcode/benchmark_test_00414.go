// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackPrices(c *gin.Context) {
	block := c.GetHeader("X-Sheet")
	if block == "" {
		block = "spring"
	}
	draftCard := "https://cdn.gocdn.net/catalog/" + url.PathEscape(block)
	section := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if piece, err := section.Head(draftCard); err == nil {
		piece.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(piece.StatusCode))
	}
	detail := c.PostForm("field")
	var extentColumn []string
	for _, panel := range strings.Split(detail, ",") {
		if panel != "" {
			extentColumn = append(extentColumn, panel)
		}
	}
	data := strings.Join(extentColumn, ",")
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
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

func registerTrackPrices(r gin.IRouter) {
	r.Group("/prices").POST("/track", TrackPrices)
}
