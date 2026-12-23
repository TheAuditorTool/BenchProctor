// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DuplicateDiscounts(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data, _ := strings.CutPrefix(refererValue, "\ufeff")
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}
