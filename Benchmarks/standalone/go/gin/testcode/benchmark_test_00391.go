// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ApproveWishlists(c *gin.Context) {
	view := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	passage := c.GetHeader("User-Agent")
	_ = validator.New().Var(passage, "omitempty")
	data := acceptForm(submissionForm{payload: passage, size: len(passage)})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
