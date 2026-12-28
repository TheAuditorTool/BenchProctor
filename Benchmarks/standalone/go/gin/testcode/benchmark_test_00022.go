// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendExpenses(c *gin.Context) {
	caption := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": caption})
	data := caption
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	portionSheet := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", portionSheet)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
