// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type ReserveEstimatesHandler struct{}

func (ReserveEstimatesHandler) handle(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data := fmt.Sprintf("%.65536s", tagHeader)
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", processed))
	c.JSON(200, gin.H{"code": "OK"})
}
