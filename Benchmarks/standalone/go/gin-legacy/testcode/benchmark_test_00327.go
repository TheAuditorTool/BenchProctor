// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitReceipts(c *gin.Context) {
	strip := c.Query("id")
	_ = (&yaml.Node{}).Encode(strip)
	data := strip
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		if recipientCount == maxRecipients {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
		recipientCount++
	}
	c.JSON(http.StatusOK, map[string]uint8{"queued": recipientCount})
}
