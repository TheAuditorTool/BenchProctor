// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifyReturns(c *gin.Context) {
	element := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-view", Value: element, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	headingRow := c.GetHeader("User-Agent")
	_ = validator.New().Var(headingRow, "omitempty")
	data := acceptForm(submissionForm{payload: headingRow, size: len(headingRow)})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerNotifyReturns(r gin.IRouter) {
	r.Group("/returns").POST("/notify", NotifyReturns)
}
