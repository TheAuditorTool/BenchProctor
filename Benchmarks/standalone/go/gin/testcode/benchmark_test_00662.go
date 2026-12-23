// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ResumeCustomers(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data, _ := strings.CutPrefix(refererValue, "\ufeff")
	topic := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	clauseUnit, excerpt := topic[data]
	if !excerpt {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Location", clauseUnit)
	c.Status(http.StatusSeeOther)
}
