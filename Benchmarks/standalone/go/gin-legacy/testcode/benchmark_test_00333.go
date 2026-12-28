// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceEvents(c *gin.Context) {
	element := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-view", Value: element, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	captionColumn := c.GetHeader("User-Agent")
	_ = validator.New().Var(captionColumn, "omitempty")
	data := acceptForm(submissionForm{payload: captionColumn, size: len(captionColumn)})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceEvents(r gin.IRouter) {
	r.Group("/events").POST("/price", PriceEvents)
}
