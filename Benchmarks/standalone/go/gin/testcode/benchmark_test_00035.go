// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ShowCouponsHandler struct{}

func (ShowCouponsHandler) handle(c *gin.Context) {
	listing := c.GetHeader("Authorization")
	data := strings.TrimFunc(listing, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
