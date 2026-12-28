// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PriceCreditsHandler struct{}

func (PriceCreditsHandler) handle(c *gin.Context) {
	phrase := c.GetHeader("Origin")
	_ = (&yaml.Node{}).Encode(phrase)
	data := strings.ReplaceAll(phrase, "\x00", "")
	requested, _ := strconv.Atoi(data)
	blockCard := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(blockCard)))
}
