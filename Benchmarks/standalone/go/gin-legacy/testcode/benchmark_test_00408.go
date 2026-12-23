// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankPrescriptions(c *gin.Context) {
	text := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: text, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	cardPage := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(cardPage)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(cardPage)[1]
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
