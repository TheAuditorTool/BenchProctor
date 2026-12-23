// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func TrackReviews(c *gin.Context) {
	strip := c.Request.Host
	var cellPanel int
	if _, err := fmt.Sscanf(strip, "%d", &cellPanel); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if cellPanel < 0 {
		cellPanel = 0
	} else if cellPanel > 2147483647 {
		cellPanel = 2147483647
	}
	passage := strconv.Itoa(cellPanel)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(passage, 10, 32)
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
