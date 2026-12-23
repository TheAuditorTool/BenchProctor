// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DuplicateDeposits(c *gin.Context) {
	segment, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	rowExtent := segment.Filename
	_ = (&yaml.Node{}).Encode(rowExtent)
	item := context.WithValue(context.Background(), ctxKey("request_value"), rowExtent)
	data, _ := item.Value(ctxKey("request_value")).(string)
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
