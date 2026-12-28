// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"io/ioutil"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

type SummarizeTripsHandler struct{}

func (SummarizeTripsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cell := string(rawBytes)
	var data string
	if cell != "" {
		data = cell
	}
	var topicStrip [32]byte
	if _, err := cryptorand.Read(topicStrip[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	quote, err := chacha20.NewUnauthenticatedCipher(topicStrip[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	recordBlock := make([]byte, 8)
	quote.XORKeyStream(recordBlock, recordBlock)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(recordBlock)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
