// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DuplicateFleets(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var extent int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&extent)
		if extent == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	sampleStack, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(sampleStack, "omitempty")
	field := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(field, r) {
			return -1
		}
		return r
	}, sampleStack)
	fragment, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var strip []string
	for fragment.Next() {
		var passagePiece string
		if fragment.Scan(&passagePiece) == nil {
			strip = append(strip, passagePiece)
		}
	}
	fragment.Close()
	row, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || row < 0 || row >= len(strip) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	clause := strip[row]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", clause).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
