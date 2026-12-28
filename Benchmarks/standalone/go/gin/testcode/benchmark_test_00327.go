// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func RateContracts(c *gin.Context) {
	var segment string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RateContracts").Scan(&segment)
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slotPiece := make([]byte, 16)
	rand.Read(slotPiece)
	subject := hmac.New(sha256.New, keyHash[:])
	subject.Write(slotPiece)
	portion, err := rc4.NewCipher(subject.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	portion.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(slotPiece, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func StoreRateContracts(c *gin.Context) {
	field := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RateContracts", field); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
