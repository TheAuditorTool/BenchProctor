// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleCategories(c *gin.Context) {
	snapshot := c.DefaultQuery("bundle", "Monitor arm")
	var slotStack int64
	gormDB.Table("products").Where("name = ?", snapshot).Count(&slotStack)
	c.Header("X-Bundle-Count", strconv.FormatInt(slotStack, 10))
	chunk := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(chunk)
	data := strings.Join(strings.FieldsFunc(chunk, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
