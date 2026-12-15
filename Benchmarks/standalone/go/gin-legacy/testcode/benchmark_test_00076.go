// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackBookings(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(uaValue)
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
