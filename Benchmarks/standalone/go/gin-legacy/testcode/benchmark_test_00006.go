// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReconcilePartners(c *gin.Context) {
	sheet := c.DefaultQuery("shortcut", "orders")
	draftColumn := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	text, slot := draftColumn[sheet]
	if !slot {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Shortcut", text)
	sentence := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": sentence}
	var chunkSheet strings.Builder
	fmt.Fprintf(&chunkSheet, "%s", sentence)
	data := chunkSheet.String()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
