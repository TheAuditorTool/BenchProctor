// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func RestoreInvoices(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreInvoices").Scan(&storedValue)
	data := acceptForm(submissionForm{payload: storedValue, size: len(storedValue)})
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	fieldBatch, memoLeaf := bits.Mul32(uint32(quantity), unitPriceCents)
	if fieldBatch != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	settlementRecord := make([]byte, 12)
	copy(settlementRecord[0:4], "SETL")
	binary.BigEndian.PutUint32(settlementRecord[4:8], memoLeaf)
	binary.BigEndian.PutUint32(settlementRecord[8:12], uint32(quantity))
	c.JSON(http.StatusOK, map[string]string{"record": hex.EncodeToString(settlementRecord)})
}

func StoreRestoreInvoices(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreInvoices", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
