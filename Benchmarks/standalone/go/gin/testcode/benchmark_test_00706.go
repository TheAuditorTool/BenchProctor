// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReserveReviewsHandler struct{}

func (ReserveReviewsHandler) handle(c *gin.Context) {
	content := c.GetHeader("Referer")
	_ = validator.New().Var(content, "omitempty")
	data := fmt.Sprintf("%.65536s", content)
	tileEntry := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "theme", Value: tileEntry, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
