// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func PrioritizeTransfers(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data, err := strconv.Unquote(xmlBody)
	if err != nil {
		data = xmlBody
	}
	var strip [32]byte
	if _, err := cryptorand.Read(strip[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	captionTile, err := chacha20.NewUnauthenticatedCipher(strip[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := make([]byte, 8)
	captionTile.XORKeyStream(subject, subject)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(subject)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
