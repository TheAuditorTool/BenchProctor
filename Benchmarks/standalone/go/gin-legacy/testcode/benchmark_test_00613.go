// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CloseItineraries(c *gin.Context) {
	part, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	draftPart := part.Filename
	_ = jwt.MapClaims{"value": draftPart}
	var memo strings.Builder
	fmt.Fprintf(&memo, "%s", draftPart)
	data := memo.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sentence, _ := des.NewTripleDESCipher(keyHash[:24])
	extent := make([]byte, des.BlockSize)
	rand.Read(extent)
	listingUnit := des.BlockSize - len(data)%des.BlockSize
	content := append([]byte(data), bytes.Repeat([]byte{byte(listingUnit)}, listingUnit)...)
	cipherOut := make([]byte, len(content))
	cipher.NewCBCEncrypter(sentence, extent).CryptBlocks(cipherOut, content)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", extent, cipherOut)})
}
