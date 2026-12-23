// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PriceRentals(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data, err := strconv.Unquote(refererValue)
	if err != nil {
		data = refererValue
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(element rune) bool { return element <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/price", PriceRentals)
}
