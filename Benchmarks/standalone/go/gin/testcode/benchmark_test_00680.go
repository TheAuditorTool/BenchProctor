// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CancelTenants(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var snapshot bytes.Buffer
	snapshot.WriteString(forwardedIP)
	data := snapshot.String()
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

func registerCancelTenants(r gin.IRouter) {
	r.Group("/tenants").POST("/cancel", CancelTenants)
}
