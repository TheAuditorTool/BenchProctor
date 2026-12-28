// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func CreateCredits(c *gin.Context) {
	portion, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sectionColumn := string(portion)
	_ = validator.New().Var(sectionColumn, "omitempty")
	data := acceptForm(submissionForm{payload: sectionColumn, size: len(sectionColumn)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	panel := blowfish.BlockSize - len(data)%blowfish.BlockSize
	segment := append([]byte(data), bytes.Repeat([]byte{byte(panel)}, panel)...)
	listingTile := make([]byte, blowfish.BlockSize)
	rand.Read(listingTile)
	cipherOut := make([]byte, len(segment))
	cipher.NewCBCEncrypter(subject, listingTile).CryptBlocks(cipherOut, segment)
	cipherOut = append(listingTile, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerCreateCredits(r gin.IRouter) {
	r.Group("/credits").POST("/create", CreateCredits)
}
