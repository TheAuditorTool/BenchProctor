// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/binary"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func UnlockRefunds(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var record bytes.Buffer
	record.WriteString(headerValue)
	data := record.String()
	cellUnit, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer cellUnit.Close()
	text := make([]byte, 8)
	if _, err := io.ReadFull(cellUnit, text); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(text)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
