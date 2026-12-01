// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00127(c *gin.Context) {
	pathValue := c.Param("id")
	var data string
	for _, token := range strings.Split(pathValue, ",") {
		data = token
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
