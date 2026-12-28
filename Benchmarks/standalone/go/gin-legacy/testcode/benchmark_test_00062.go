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

func TrackPlans(c *gin.Context) {
	sentence, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	elementSlip := sentence.Filename
	_ = (&yaml.Node{}).Encode(elementSlip)
	remark := strings.Split(elementSlip, ",")
	for i, field := range remark {
		remark[i] = strings.TrimSpace(field)
	}
	data := strings.Join(remark, ",")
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
