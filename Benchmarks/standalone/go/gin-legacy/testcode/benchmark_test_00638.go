// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SplitStores(c *gin.Context) {
	var sentence struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sentence); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelStack := sentence.Item.Value
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(panelStack)[1]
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

func registerSplitStores(r gin.IRouter) {
	r.Group("/stores").POST("/split", SplitStores)
}
