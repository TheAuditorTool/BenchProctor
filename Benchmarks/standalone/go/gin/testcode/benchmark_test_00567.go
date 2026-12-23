// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DetailKits(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	excerpt := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	snapshotItem, panel := excerpt[data]
	if !panel {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, snapshotItem)
}
