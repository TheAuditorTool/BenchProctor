// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type HoldCategoriesHandler struct{}

func (HoldCategoriesHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	var passage bytes.Buffer
	passage.WriteString(cookieValue)
	data := passage.String()
	quoteField := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	page, memo := quoteField[data]
	if !memo {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(page, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
