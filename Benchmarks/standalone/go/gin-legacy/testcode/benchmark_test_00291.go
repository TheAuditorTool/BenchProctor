// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func PinTransfers(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
