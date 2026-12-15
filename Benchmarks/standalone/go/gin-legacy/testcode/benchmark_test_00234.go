// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeTeams(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	data, _ := url.QueryUnescape(cookieValue)
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Location", processed)
	c.Status(http.StatusSeeOther)
}
