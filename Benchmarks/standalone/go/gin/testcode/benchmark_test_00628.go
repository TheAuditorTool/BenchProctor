// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmCoupons(c *gin.Context) {
	chunk := c.DefaultQuery("bundle", "Monitor arm")
	var fragmentPage int64
	gormDB.Table("products").Where("name = ?", chunk).Count(&fragmentPage)
	c.Header("X-Bundle-Count", strconv.FormatInt(fragmentPage, 10))
	snapshot := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(snapshot)
	data := strings.Join(strings.FieldsFunc(snapshot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	caption := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(caption)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
