// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateDevices(c *gin.Context) {
	var sheet struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sheet); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sectionSheet := sheet.Payload
	_ = validator.New().Var(sectionSheet, "omitempty")
	condenseColumn := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(condenseColumn, sectionSheet)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
