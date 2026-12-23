// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type DuplicateProposalsHandler struct{}

func (DuplicateProposalsHandler) handle(c *gin.Context) {
	field := c.DefaultQuery("accessory", "Desk lamp")
	var chunkStrip int64
	gormDB.Table("products").Where("name = ?", field).Count(&chunkStrip)
	c.Header("X-Accessory-Count", strconv.FormatInt(chunkStrip, 10))
	clause := c.GetHeader("Authorization")
	data := strings.Join(strings.FieldsFunc(clause, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
