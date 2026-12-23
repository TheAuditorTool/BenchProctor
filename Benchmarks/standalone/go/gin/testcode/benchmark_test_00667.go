// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func NotifyInstallments(c *gin.Context) {
	row := c.GetHeader("X-Forwarded-Host")
	captionEntry := strings.NewReplacer("\x00", "").Replace
	data := captionEntry(row)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	content, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	remark := make([]byte, des.BlockSize)
	rand.Read(remark)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(content, remark).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(remark, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
