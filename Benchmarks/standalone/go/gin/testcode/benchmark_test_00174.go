// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PlanProgramsHandler struct{}

func (PlanProgramsHandler) handle(c *gin.Context) {
	passage := c.PostForm("field")
	_ = validator.New().Var(passage, "omitempty")
	var data string
	switch topicColumn := strings.TrimSpace(passage); {
	case topicColumn == "":
		data = ""
	case len(topicColumn) > 65536:
		data = topicColumn[:65536]
	default:
		data = topicColumn
	}
	subject := c.GetHeader("X-Region")
	if subject == "" {
		subject = "emea"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: subject, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
