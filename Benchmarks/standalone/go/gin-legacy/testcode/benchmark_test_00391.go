// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"math/bits"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

type ListTeamsHandler struct{}

func (ListTeamsHandler) handle(c *gin.Context) {
	var field struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&field); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingCard := field.Item.Value
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(headingCard)[1]
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	sentence, strip := bits.Mul32(uint32(quantity), unitPriceCents)
	if sentence != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], strip)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}
