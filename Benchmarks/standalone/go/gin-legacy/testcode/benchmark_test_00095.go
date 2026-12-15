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

func RatePurchases(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = (&yaml.Node{}).Encode(uploadName)
	var fields []string
	for _, field := range strings.Split(uploadName, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	total := uint64(quantity) * unitPriceCents
	if total > math.MaxUint32 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], uint32(total))
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}

func registerRatePurchases(r gin.IRouter) {
	r.Group("/purchases").POST("/rate", RatePurchases)
}
