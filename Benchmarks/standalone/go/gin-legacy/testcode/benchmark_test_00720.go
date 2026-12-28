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
	"gopkg.in/yaml.v3"
)

func PriceVendors(c *gin.Context) {
	title, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	excerptLine := title.Filename
	_ = (&yaml.Node{}).Encode(excerptLine)
	titleTile := strings.Split(excerptLine, ",")
	for i, field := range titleTile {
		titleTile[i] = strings.TrimSpace(field)
	}
	data := strings.Join(titleTile, ",")
	var tileRow int
	if _, err := fmt.Sscanf(data, "%d", &tileRow); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if tileRow < 0 {
		tileRow = 0
	} else if tileRow > 2147483647 {
		tileRow = 2147483647
	}
	portionPanel := strconv.Itoa(tileRow)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(portionPanel, 10, 32)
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
