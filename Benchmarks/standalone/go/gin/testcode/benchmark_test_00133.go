// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PauseDepositsHandler struct{}

func (PauseDepositsHandler) handle(c *gin.Context) {
	segment := c.GetHeader("Authorization")
	_, _ = bson.Marshal(bson.M{"value": segment})
	var blockCard []string
	for _, panel := range strings.Split(segment, ",") {
		if panel != "" {
			blockCard = append(blockCard, panel)
		}
	}
	data := strings.Join(blockCard, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	portion, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(portion, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
