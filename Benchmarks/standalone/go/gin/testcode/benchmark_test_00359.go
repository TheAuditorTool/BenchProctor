// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmAddresses(c *gin.Context) {
	draft := c.GetHeader("Authorization")
	segments := strings.Split(draft, ",")
	data := strings.Join(segments, " ")
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
