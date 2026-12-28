// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UpdateStores(c *gin.Context) {
	var sentence struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sentence); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	noteBlock := sentence.Item.Value
	_ = jwt.MapClaims{"value": noteBlock}
	var sheet []string
	for _, text := range strings.Split(noteBlock, ",") {
		if text != "" {
			sheet = append(sheet, text)
		}
	}
	data := strings.Join(sheet, ",")
	block := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	topicItem, element := block[data]
	if !element {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, topicItem)
}
