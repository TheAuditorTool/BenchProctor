// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ConfirmTermsHandler struct{}

func (ConfirmTermsHandler) handle(c *gin.Context) {
	theme := c.GetHeader("X-Theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	segment := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(segment)
	var sheetLeaf bytes.Buffer
	sheetLeaf.WriteString(segment)
	data := sheetLeaf.String()
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
