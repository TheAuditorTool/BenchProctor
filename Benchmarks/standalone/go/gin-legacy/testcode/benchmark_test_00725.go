// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RescheduleWarehouses(c *gin.Context) {
	clause := c.DefaultQuery("year", "2026")
	var elementColumn int
	if _, err := fmt.Sscanf(clause, "%d", &elementColumn); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	tile := strconv.Itoa(elementColumn)
	c.Header("Link", "</reports?year=" + url.QueryEscape(tile) + ">; rel=\"self\"")
	notice, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(notice, "omitempty")
	block, _ := hex.DecodeString(notice)
	data := string(block)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
