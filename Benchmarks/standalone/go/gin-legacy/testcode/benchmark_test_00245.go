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

func ExtendCarriers(c *gin.Context) {
	block := c.DefaultQuery("year", "2026")
	var pageCard int
	if _, err := fmt.Sscanf(block, "%d", &pageCard); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	field := strconv.Itoa(pageCard)
	c.Header("Link", "</reports?year=" + url.QueryEscape(field) + ">; rel=\"self\"")
	notice, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(notice, "omitempty")
	tile, _ := hex.DecodeString(notice)
	data := string(tile)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
