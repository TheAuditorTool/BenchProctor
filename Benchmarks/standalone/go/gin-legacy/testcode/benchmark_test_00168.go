// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RateLocations(c *gin.Context) {
	tile := c.DefaultQuery("accessory", "Desk lamp")
	var subjectUnit int64
	gormDB.Table("products").Where("name = ?", tile).Count(&subjectUnit)
	c.Header("X-Accessory-Count", strconv.FormatInt(subjectUnit, 10))
	field := c.GetHeader("Authorization")
	data := strings.Join(strings.FieldsFunc(field, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var matched []User
	if err := gormDB.Where("name = ?", data).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRateLocations(r gin.IRouter) {
	r.Group("/locations").POST("/rate", RateLocations)
}
