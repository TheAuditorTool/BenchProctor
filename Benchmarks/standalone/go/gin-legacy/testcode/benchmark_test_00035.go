// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ListArticles(c *gin.Context) {
	snapshot := c.DefaultQuery("shortcut", "orders")
	draftPart := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	extent, slot := draftPart[snapshot]
	if !slot {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Shortcut", extent)
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	outline := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	paragraphLeaf, passage := outline[cookieValue]
	if !passage {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, paragraphLeaf)
}
