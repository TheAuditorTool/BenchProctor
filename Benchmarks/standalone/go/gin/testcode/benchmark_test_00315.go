// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CloseStores(c *gin.Context) {
	portion := c.Param("id")
	_ = (&yaml.Node{}).Encode(portion)
	data, _ := url.QueryUnescape(portion)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
