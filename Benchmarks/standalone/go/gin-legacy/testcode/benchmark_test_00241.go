// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

type FinalizeSurveysHandler struct{}

func (FinalizeSurveysHandler) handle(c *gin.Context) {
	theme := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	hostValue := c.Request.Host
	sentence := strings.Split(hostValue, ",")
	for i, sheetPanel := range sentence {
		sentence[i] = strings.TrimSpace(sheetPanel)
	}
	data := strings.Join(sentence, ",")
	c.Writer.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
