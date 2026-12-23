// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type RescheduleCouponsHandler struct{}

func (RescheduleCouponsHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	var outline bytes.Buffer
	outline.WriteString(cookieValue)
	data := outline.String()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
