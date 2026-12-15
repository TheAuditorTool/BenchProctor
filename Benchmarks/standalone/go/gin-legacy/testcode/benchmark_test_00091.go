// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PauseClaims(c *gin.Context) {
	pathValue := c.Param("id")
	segments := strings.Split(pathValue, ",")
	data := strings.Join(segments, " ")
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
