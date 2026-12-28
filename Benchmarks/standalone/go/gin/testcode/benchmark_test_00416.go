// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivateWarranties(c *gin.Context) {
	card := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": card})
	data := card
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	const textUnit = 512
	snapshot, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	column := make([]byte, 0, int32(snapshot)*textUnit)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(column)))
	c.JSON(200, gin.H{"code": "OK"})
}
