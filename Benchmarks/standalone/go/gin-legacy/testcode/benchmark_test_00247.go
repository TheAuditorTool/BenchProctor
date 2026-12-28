// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchShipments(c *gin.Context) {
	sheet := c.GetHeader("X-Shortcut")
	if sheet == "" {
		sheet = "orders"
	}
	stripTile := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	text, draft := stripTile[sheet]
	if !draft {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", text)
	slot := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(slot)
	data := slot
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}
