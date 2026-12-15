// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

type RankMilestonesHandler struct{}

func (RankMilestonesHandler) handle(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), forwardedHost)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	legacyBlock, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(legacyBlock, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
