// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenPatients(c *gin.Context) {
	var sample struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sample); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	stripPart := sample.Payload
	_ = validator.New().Var(stripPart, "omitempty")
	resolveBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveBatch, stripPart)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenPatients(r gin.IRouter) {
	r.Group("/patients").POST("/reopen", ReopenPatients)
}
