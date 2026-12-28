// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceCarts(c *gin.Context) {
	summary := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: summary, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_ = validator.New().Var(jsonValue, "omitempty")
	var slotRecord bytes.Buffer
	slotRecord.WriteString(jsonValue)
	data := slotRecord.String()
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
