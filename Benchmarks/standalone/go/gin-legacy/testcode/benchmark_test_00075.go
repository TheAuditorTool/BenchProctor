// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SplitEstimates(c *gin.Context) {
	snapshot := c.DefaultQuery("shortcut", "orders")
	columnField := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	passage, page := columnField[snapshot]
	if !page {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Shortcut", passage)
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	c.Redirect(http.StatusFound, cookieValue)
}
