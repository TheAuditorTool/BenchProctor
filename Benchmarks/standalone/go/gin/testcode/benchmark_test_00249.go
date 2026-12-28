// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func CancelMemberships(c *gin.Context) {
	var portion struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&portion); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	postingStrip := portion.Payload
	deliverBlock := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(deliverBlock, postingStrip)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var phrase int
	var listing string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&phrase, &listing); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
