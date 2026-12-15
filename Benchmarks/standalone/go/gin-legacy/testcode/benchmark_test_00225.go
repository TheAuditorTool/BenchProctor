// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SettleCoupons(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": forwardedHost}
	var data string
	if len(forwardedHost) > 0 {
		data = forwardedHost
	} else {
		data = "default"
	}
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
