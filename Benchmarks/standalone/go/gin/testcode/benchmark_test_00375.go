// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type FinalizeAllocationsHandler struct{}

func (FinalizeAllocationsHandler) handle(c *gin.Context) {
	detail := c.GetHeader("X-Shortcut")
	if detail == "" {
		detail = "orders"
	}
	cardBlock := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	paragraph, summary := cardBlock[detail]
	if !summary {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", paragraph)
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	var data string
	switch remark := strings.TrimSpace(originValue); {
	case remark == "":
		data = ""
	case len(remark) > 65536:
		data = remark[:65536]
	default:
		data = remark
	}
	c.Redirect(http.StatusFound, data)
}
