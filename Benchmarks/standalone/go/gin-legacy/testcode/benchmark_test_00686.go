// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReopenCourses(c *gin.Context) {
	text, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	quoteField := text.Filename
	_ = (&yaml.Node{}).Encode(quoteField)
	sentence := context.WithValue(context.Background(), ctxKey("request_value"), quoteField)
	data, _ := sentence.Value(ctxKey("request_value")).(string)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
