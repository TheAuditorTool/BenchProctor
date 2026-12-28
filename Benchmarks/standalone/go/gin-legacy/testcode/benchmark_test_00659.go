// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RescheduleCredits(c *gin.Context) {
	chunk, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(chunk)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(chunk)[1]
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode == nil {
		totalNode = &xmlquery.Node{Type: xmlquery.TextNode, Data: "0"}
	}
	orderTotal := totalNode.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
}
