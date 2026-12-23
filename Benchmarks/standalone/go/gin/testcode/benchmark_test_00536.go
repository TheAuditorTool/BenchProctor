// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func HoldItineraries(c *gin.Context) {
	chunk := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(chunk, "omitempty")
	sectionStack, _ := hex.DecodeString(chunk)
	data := string(sectionStack)
	snapshot := c.GetHeader("X-Offset")
	if snapshot == "" {
		snapshot = "0"
	}
	var posting int
	if _, err := fmt.Sscanf(snapshot, "%d", &posting); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	excerpt := strconv.Itoa(posting)
	c.Header("X-Offset", excerpt)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
