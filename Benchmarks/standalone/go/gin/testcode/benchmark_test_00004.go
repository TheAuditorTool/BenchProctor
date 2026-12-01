// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00004(c *gin.Context) {
	pathValue := c.Param("id")
	capture := func() string { return strings.TrimSpace(pathValue) }
	data := capture()
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
