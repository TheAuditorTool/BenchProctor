// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchVenues(c *gin.Context) {
	draft := c.DefaultQuery("year", "2026")
	var paragraphField int
	if _, err := fmt.Sscanf(draft, "%d", &paragraphField); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	outline := strconv.Itoa(paragraphField)
	c.Header("Link", "</reports?year=" + url.QueryEscape(outline) + ">; rel=\"self\"")
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(cookieValue, "omitempty")
	entry := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(entry, r) {
			return -1
		}
		return r
	}, cookieValue)
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
