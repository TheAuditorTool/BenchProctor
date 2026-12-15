// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ApprovePayments(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data, unquoteErr := strconv.Unquote(tagHeader)
	if unquoteErr != nil {
		data = tagHeader
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
