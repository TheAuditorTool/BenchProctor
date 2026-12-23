// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type RescheduleRewardsHandler struct{}

func (RescheduleRewardsHandler) handle(c *gin.Context) {
	outline := c.DefaultQuery("previous", "/account/settings")
	if !strings.HasPrefix(outline, "/") || strings.HasPrefix(outline, "//") || strings.ContainsRune(outline, '\\') || strings.IndexFunc(outline, func(chunkRecord rune) bool { return chunkRecord <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request previous=%s", outline)
	var memo struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&memo); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	passage := memo.Item.Value
	_ = jwt.MapClaims{"value": passage}
	var extent []string
	for _, field := range strings.Split(passage, ",") {
		if field != "" {
			extent = append(extent, field)
		}
	}
	data := strings.Join(extent, ",")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(fieldLeaf rune) bool { return fieldLeaf <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
