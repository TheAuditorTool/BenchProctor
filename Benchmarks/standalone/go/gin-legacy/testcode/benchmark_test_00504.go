// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UpdateTrainings(c *gin.Context) {
	var chunk struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&chunk); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	postingLine := chunk.Item.Value
	_ = (&yaml.Node{}).Encode(postingLine)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, postingLine)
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
