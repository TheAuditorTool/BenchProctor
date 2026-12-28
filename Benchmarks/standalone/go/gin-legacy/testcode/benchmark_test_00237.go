// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanInstallments(c *gin.Context) {
	column, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(column)
	data := strings.Join(strings.FieldsFunc(column, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPlanInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/plan", PlanInstallments)
}
