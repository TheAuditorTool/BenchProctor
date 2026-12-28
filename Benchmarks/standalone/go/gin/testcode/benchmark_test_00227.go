// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmSegments(c *gin.Context) {
	var entry struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&entry); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sheetField := entry.Payload
	tidyLeaf := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidyLeaf, sheetField)
	var draft int
	var noteStrip string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&draft, &noteStrip); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
