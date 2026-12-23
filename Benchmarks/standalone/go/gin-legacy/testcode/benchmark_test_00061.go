// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReopenPromotionsHandler struct{}

func (ReopenPromotionsHandler) handle(c *gin.Context) {
	piece := c.Request.Host
	var columnRecord strings.Builder
	fmt.Fprintf(&columnRecord, "%s", piece)
	data := columnRecord.String()
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var passage uint32
		recipientCount, passage = bits.Add32(recipientCount, 1, 0)
		if passage != 0 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if recipientCount > maxRecipients {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint32{"queued": recipientCount})
}
