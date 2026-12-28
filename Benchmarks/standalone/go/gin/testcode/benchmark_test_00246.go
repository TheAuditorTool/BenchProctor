// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyStores(c *gin.Context) {
	block := c.PostForm("field")
	_ = validator.New().Var(block, "omitempty")
	var data string
	switch recordPart := strings.TrimSpace(block); {
	case recordPart == "":
		data = ""
	case len(recordPart) > 65536:
		data = recordPart[:65536]
	default:
		data = recordPart
	}
	note := c.GetHeader("X-Region")
	if note == "" {
		note = "emea"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: note, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
