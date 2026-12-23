// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitBenefits(c *gin.Context) {
	chunk := c.Param("id")
	_ = (&yaml.Node{}).Encode(chunk)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	var matched []User
	if err := gormDB.Order(chunk).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
