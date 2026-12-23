// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifyAssets(c *gin.Context) {
	piece := c.GetHeader("Referer")
	_ = validator.New().Var(piece, "omitempty")
	data := fmt.Sprintf("%.65536s", piece)
	elementCard := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "theme", Value: elementCard, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerNotifyAssets(r gin.IRouter) {
	r.Group("/assets").POST("/notify", NotifyAssets)
}
