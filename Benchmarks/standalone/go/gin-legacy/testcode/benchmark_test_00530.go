// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CancelInspectionsHandler struct{}

func (CancelInspectionsHandler) handle(c *gin.Context) {
	segment := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: segment, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sheetBlock := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(sheetBlock)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sheetBlock)[1]
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
