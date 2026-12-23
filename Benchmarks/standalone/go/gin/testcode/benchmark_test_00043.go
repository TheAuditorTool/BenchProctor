// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseFleets(c *gin.Context) {
	block := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(block, "omitempty")
	var elementRow strings.Builder
	fmt.Fprintf(&elementRow, "%s", block)
	data := elementRow.String()
	var sheet int
	if _, err := fmt.Sscanf(data, "%d", &sheet); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	text := strconv.Itoa(max(0, min(sheet, 2147483647)))
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(text, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	if quantity > math.MaxUint32/uint64(unitPriceCents) {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
