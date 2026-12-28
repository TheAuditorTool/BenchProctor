// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldClaims(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := acceptValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
