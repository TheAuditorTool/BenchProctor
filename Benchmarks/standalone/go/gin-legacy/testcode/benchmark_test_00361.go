// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceContracts(c *gin.Context) {
	item := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: item, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	noticeCard := c.GetHeader("Origin")
	_ = validator.New().Var(noticeCard, "omitempty")
	data := strings.ReplaceAll(noticeCard, "\x00", "")
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
