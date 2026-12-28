// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankLeads(c *gin.Context) {
	var subject struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&subject)
	pageItem := subject.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": pageItem})
	field := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(field, r) {
			return -1
		}
		return r
	}, pageItem)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segment := hmac.New(sha256.New, keyHash[:])
	segment.Write([]byte("enc"))
	panel := hmac.New(sha256.New, keyHash[:])
	panel.Write([]byte("mac"))
	outlineTile, err := aes.NewCipher(segment.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	portion := aes.BlockSize - len(data)%aes.BlockSize
	page := append([]byte(data), bytes.Repeat([]byte{byte(portion)}, portion)...)
	clauseLeaf := make([]byte, aes.BlockSize)
	rand.Read(clauseLeaf)
	cipherOut := make([]byte, len(page))
	cipher.NewCBCEncrypter(outlineTile, clauseLeaf).CryptBlocks(cipherOut, page)
	cipherOut = append(clauseLeaf, cipherOut...)
	panelRow := hmac.New(sha256.New, panel.Sum(nil))
	panelRow.Write(cipherOut)
	cipherOut = append(cipherOut, panelRow.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
