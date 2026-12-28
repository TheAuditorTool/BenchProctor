// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CreateCollections(c *gin.Context) {
	var page struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&page); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outlineField := page.Item.Value
	_ = (&yaml.Node{}).Encode(outlineField)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, outlineField)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
}
