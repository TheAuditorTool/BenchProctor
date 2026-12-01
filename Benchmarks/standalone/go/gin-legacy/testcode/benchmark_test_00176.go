// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00176(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", uaValue)
	data := relayBuilder.String()
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
