// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelListings(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", basicUser)
	data := relayBuilder.String()
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	allocated := uint64(requested) + 1
	if allocated > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(allocated, 10))
}

func registerCancelListings(r gin.IRouter) {
	r.Group("/listings").POST("/cancel", CancelListings)
}
