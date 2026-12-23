// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateTasks(c *gin.Context) {
	excerpt := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(excerpt, "omitempty")
	stripLot, _ := hex.DecodeString(excerpt)
	data := string(stripLot)
	snapshot := c.GetHeader("X-Offset")
	if snapshot == "" {
		snapshot = "0"
	}
	var sample int
	if _, err := fmt.Sscanf(snapshot, "%d", &sample); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	caption := strconv.Itoa(sample)
	c.Header("X-Offset", caption)
	var matched []User
	if err := gormDB.Table(fmt.Sprintf(`"%s"`, strings.ReplaceAll(data, `"`, `""`))).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
