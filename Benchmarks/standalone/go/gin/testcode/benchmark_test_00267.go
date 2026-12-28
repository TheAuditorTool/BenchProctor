// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PinFleets(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	card := strings.NewReplacer("\x00", "").Replace
	data := card(forwardedIP)
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var summaryBlock uint32
		recipientCount, summaryBlock = bits.Add32(recipientCount, 1, 0)
		if summaryBlock != 0 {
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
