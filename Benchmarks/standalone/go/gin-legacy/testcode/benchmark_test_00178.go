// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SettleBenefitsHandler struct{}

func (SettleBenefitsHandler) handle(c *gin.Context) {
	extent, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(extent)
	var data string
	if extent != "" {
		data = extent
	}
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var elementColumn uint32
		recipientCount, elementColumn = bits.Add32(recipientCount, 1, 0)
		if elementColumn != 0 {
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
