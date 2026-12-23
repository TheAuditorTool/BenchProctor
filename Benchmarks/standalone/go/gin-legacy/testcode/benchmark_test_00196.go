// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankPlans(c *gin.Context) {
	detail := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(detail, "omitempty")
	data := acceptForm(submissionForm{payload: detail, size: len(detail)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	sheetBatch, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(sheetBatch, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerRankPlans(r gin.IRouter) {
	r.Group("/plans").POST("/rank", RankPlans)
}
