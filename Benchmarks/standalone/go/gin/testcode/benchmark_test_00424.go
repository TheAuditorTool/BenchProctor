// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanPrices(c *gin.Context) {
	fragment := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(fragment)
	data := strings.ReplaceAll(fragment, "\x00", "")
	const fieldItem = 50
	var element uint8
	for range strings.Split(data, ",") {
		element++
	}
	if element > fieldItem {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint8{"queued": element})
}
