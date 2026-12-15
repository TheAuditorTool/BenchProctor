// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type HoldReceiptsHandler struct{}

func (HoldReceiptsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_ = jwt.MapClaims{"value": pathValue}
	data := strings.Join(strings.FieldsFunc(pathValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	allocated, carry := bits.Add32(uint32(requested), 1, 0)
	if carry != 0 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(uint64(allocated), 10))
}
