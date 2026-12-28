// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PlanDonationsHandler struct{}

func (PlanDonationsHandler) handle(c *gin.Context) {
	block := c.GetHeader("X-Landing")
	if block == "" {
		block = "home"
	}
	topicItem := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	slot, sheet := topicItem[block]
	if !sheet {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Landing", slot)
	element := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(element)
	data := strings.ReplaceAll(element, "\x00", "")
	c.Redirect(http.StatusFound, data)
}
