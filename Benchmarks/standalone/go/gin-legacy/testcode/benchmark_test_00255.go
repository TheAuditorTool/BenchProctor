// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00255(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	data := uaValue
	if _, after, ok := strings.Cut(uaValue, ","); ok {
		data = after
	}
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
