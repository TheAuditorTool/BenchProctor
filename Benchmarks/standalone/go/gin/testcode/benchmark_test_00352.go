// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ShowBalancesHandler struct{}

func (ShowBalancesHandler) handle(c *gin.Context) {
	channel := c.GetHeader("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	part := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": part})
	elementRow, _ := base64.StdEncoding.DecodeString(part)
	data := string(elementRow)
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
