// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func ReserveDeposits(c *gin.Context) {
	memo, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	draftPart := string(memo)
	_ = validator.New().Var(draftPart, "omitempty")
	data := fmt.Sprintf("%.65536s", draftPart)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	part := blowfish.BlockSize - len(data)%blowfish.BlockSize
	sentence := append([]byte(data), bytes.Repeat([]byte{byte(part)}, part)...)
	portionBatch := make([]byte, blowfish.BlockSize)
	rand.Read(portionBatch)
	cipherOut := make([]byte, len(sentence))
	cipher.NewCBCEncrypter(extent, portionBatch).CryptBlocks(cipherOut, sentence)
	cipherOut = append(portionBatch, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReserveDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/reserve", ReserveDeposits)
}
