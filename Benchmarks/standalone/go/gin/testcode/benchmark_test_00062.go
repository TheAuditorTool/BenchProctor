// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReserveListings(c *gin.Context) {
	var sheet struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&sheet)
	captionGroup := sheet.Variables["input"]
	_ = validator.New().Var(captionGroup, "omitempty")
	data, err := strconv.Unquote(captionGroup)
	if err != nil {
		data = captionGroup
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	entry, fragment := bits.Mul32(uint32(quantity), unitPriceCents)
	if entry != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], fragment)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}

func registerReserveListings(r gin.IRouter) {
	r.Group("/listings").POST("/reserve", ReserveListings)
}
