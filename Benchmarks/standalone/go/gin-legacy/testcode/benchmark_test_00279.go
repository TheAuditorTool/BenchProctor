// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func BatchPartners(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	data := strings.TrimFunc(basicUser, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
