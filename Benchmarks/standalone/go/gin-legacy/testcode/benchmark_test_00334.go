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

func DuplicateWishlists(c *gin.Context) {
	element := c.GetHeader("X-Shortcut")
	if element == "" {
		element = "orders"
	}
	passageColumn := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	text, draft := passageColumn[element]
	if !draft {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", text)
	sheet := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(sheet)
	data := sheet
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	elementSlip := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sentence, outlineExtent := elementSlip[data]
	if !outlineExtent {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", sentence))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDuplicateWishlists(r gin.IRouter) {
	r.Group("/wishlists").POST("/duplicate", DuplicateWishlists)
}
