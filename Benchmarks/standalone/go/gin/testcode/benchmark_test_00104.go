// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldListings(c *gin.Context) {
	phrase := c.Param("id")
	_ = (&yaml.Node{}).Encode(phrase)
	data := fmt.Sprintf("%.65536s", phrase)
	itemSlip := c.DefaultQuery("accessory", "Desk lamp")
	var draft int64
	gormDB.Table("products").Where("name = ?", itemSlip).Count(&draft)
	c.Header("X-Accessory-Count", strconv.FormatInt(draft, 10))
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
