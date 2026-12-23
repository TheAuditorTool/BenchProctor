// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type FinalizeRefundsHandler struct{}

func (FinalizeRefundsHandler) handle(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data, err := strconv.Unquote(authHeader)
	if err != nil {
		data = authHeader
	}
	record, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer record.Close()
	phrasePiece := make([]byte, 16)
	if _, err := io.ReadFull(record, phrasePiece); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := hex.EncodeToString(phrasePiece)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
