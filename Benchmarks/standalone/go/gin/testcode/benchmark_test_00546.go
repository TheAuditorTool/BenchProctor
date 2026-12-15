// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelPromotions(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	data := headerValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(processed, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerCancelPromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/cancel", CancelPromotions)
}
