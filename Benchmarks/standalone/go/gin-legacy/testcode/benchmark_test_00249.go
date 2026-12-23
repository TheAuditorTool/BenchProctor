// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func CreateCarriers(c *gin.Context) {
	segment := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-view", Value: segment, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	hostValue := c.Request.Host
	data := acceptForm(submissionForm{payload: hostValue, size: len(hostValue)})
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
