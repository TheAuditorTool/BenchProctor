// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type TrackBalancesHandler struct{}

func (TrackBalancesHandler) handle(c *gin.Context) {
	channel := c.GetHeader("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	text, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sectionExtent := string(text)
	_ = jwt.MapClaims{"value": sectionExtent}
	data, _ := strings.CutPrefix(sectionExtent, "\ufeff")
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
