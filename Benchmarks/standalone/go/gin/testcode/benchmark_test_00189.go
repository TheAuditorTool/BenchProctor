// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type AssignReceiptsHandler struct{}

func (AssignReceiptsHandler) handle(c *gin.Context) {
	var quote struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&quote); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	phraseCard := quote.Item.Value
	_, _ = bson.Marshal(bson.M{"value": phraseCard})
	var data string
	switch content := strings.TrimSpace(phraseCard); {
	case content == "":
		data = ""
	case len(content) > 65536:
		data = content[:65536]
	default:
		data = content
	}
	panel := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	element, fieldRecord := panel[data]
	if !fieldRecord {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", element))
	c.JSON(200, gin.H{"code": "OK"})
}
