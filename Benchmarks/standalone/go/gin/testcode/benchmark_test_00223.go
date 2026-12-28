// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignUnits(c *gin.Context) {
	listing := c.Param("id")
	_ = (&yaml.Node{}).Encode(listing)
	data := fmt.Sprintf("%.65536s", listing)
	recordTile := c.DefaultQuery("accessory", "Desk lamp")
	var outline int64
	gormDB.Table("products").Where("name = ?", recordTile).Count(&outline)
	c.Header("X-Accessory-Count", strconv.FormatInt(outline, 10))
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReassignUnits(r gin.IRouter) {
	r.Group("/units").POST("/reassign/:id", ReassignUnits)
}
