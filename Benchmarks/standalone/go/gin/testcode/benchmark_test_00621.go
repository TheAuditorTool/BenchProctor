// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleRosters(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	cell := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := cell.Value(ctxKey("request_value")).(string)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	portionStrip := uint64(requested) + 1
	if portionStrip > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(portionStrip, 10))
}

func registerSettleRosters(r gin.IRouter) {
	r.Group("/rosters").POST("/settle", SettleRosters)
}
