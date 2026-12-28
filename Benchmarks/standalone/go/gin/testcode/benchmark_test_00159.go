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

func SettleSuppliers(c *gin.Context) {
	segment := c.DefaultQuery("year", "2026")
	var blockPiece int
	if _, err := fmt.Sscanf(segment, "%d", &blockPiece); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	entry := strconv.Itoa(blockPiece)
	c.Header("Link", "</reports?year=" + url.QueryEscape(entry) + ">; rel=\"self\"")
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(cookieValue, "omitempty")
	draft := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(draft, r) {
			return -1
		}
		return r
	}, cookieValue)
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettleSuppliers(r gin.IRouter) {
	r.Group("/suppliers").POST("/settle", SettleSuppliers)
}
