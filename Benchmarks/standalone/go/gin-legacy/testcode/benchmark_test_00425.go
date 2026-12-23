// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ListShipments(c *gin.Context) {
	theme := c.GetHeader("X-Theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	item := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(item)
	var columnPart bytes.Buffer
	columnPart.WriteString(item)
	data := columnPart.String()
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerListShipments(r gin.IRouter) {
	r.Group("/shipments").POST("/list", ListShipments)
}
