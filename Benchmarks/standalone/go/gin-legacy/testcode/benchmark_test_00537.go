// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivateLessons(c *gin.Context) {
	remark := c.Request.Header.Values("X-Tag")
	var segmentLot string
	if len(remark) > 0 {
		segmentLot = remark[0]
	}
	_ = (&yaml.Node{}).Encode(segmentLot)
	var extent []string
	for _, field := range strings.Split(segmentLot, ",") {
		if field != "" {
			extent = append(extent, field)
		}
	}
	data := strings.Join(extent, ",")
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
