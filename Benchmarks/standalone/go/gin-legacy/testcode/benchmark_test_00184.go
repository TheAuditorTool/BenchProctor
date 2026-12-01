// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00184(c *gin.Context) {
	pathValue := c.Param("id")
	data := strings.ReplaceAll(pathValue, "\x00", "")
	c.Set("data", data)
}
