// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00292(c *gin.Context) {
	pathValue := c.Param("id")
	data := strings.ReplaceAll(pathValue, "\x00", "")
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
