// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleSegments(c *gin.Context) {
	extent := c.Request.Header.Values("X-Tag")
	var cardLine string
	if len(extent) > 0 {
		cardLine = extent[0]
	}
	_ = (&yaml.Node{}).Encode(cardLine)
	var clause []string
	for _, field := range strings.Split(cardLine, ",") {
		if field != "" {
			clause = append(clause, field)
		}
	}
	data := strings.Join(clause, ",")
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	elementPiece := uint64(quantity) * unitPriceCents
	if elementPiece > math.MaxUint32 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(elementPiece))
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
