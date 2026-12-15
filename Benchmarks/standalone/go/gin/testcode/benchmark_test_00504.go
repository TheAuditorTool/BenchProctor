// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type NotifyEventsHandler struct{}

func (NotifyEventsHandler) handle(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = (&yaml.Node{}).Encode(originValue)
	var data string
	if len(originValue) > 0 {
		data = originValue
	} else {
		data = "default"
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	overflow, total := bits.Mul32(uint32(quantity), unitPriceCents)
	if overflow != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], total)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
