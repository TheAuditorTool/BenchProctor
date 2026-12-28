// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ExtendClinicsHandler struct{}

func (ExtendClinicsHandler) handle(c *gin.Context) {
	tile := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(tile)
	quotePart := strings.Split(tile, ",")
	data := strings.Join(quotePart, " ")
	var u User
	if err := gormDB.Where("id = ?", data).First(&u).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
