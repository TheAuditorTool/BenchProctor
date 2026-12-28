// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ShowPurchases(c *gin.Context) {
	block := c.GetHeader("X-Sheet")
	if block == "" {
		block = "spring"
	}
	noteSheet := "https://cdn.gocdn.net/catalog/" + url.PathEscape(block)
	detail := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if posting, err := detail.Head(noteSheet); err == nil {
		posting.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(posting.StatusCode))
	}
	section := c.PostForm("field")
	var pageBlock []string
	for _, panel := range strings.Split(section, ",") {
		if panel != "" {
			pageBlock = append(pageBlock, panel)
		}
	}
	data := strings.Join(pageBlock, ",")
	piece := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(piece, "application/json", strings.NewReader(`{"event":"export.ready"}`))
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
