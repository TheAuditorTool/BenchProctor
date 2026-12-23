// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleCollections(c *gin.Context) {
	section, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": section})
	columnLot := context.WithValue(context.Background(), ctxKey("request_value"), section)
	data, _ := columnLot.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	row := hmac.New(sha256.New, keyHash[:])
	row.Write([]byte("enc"))
	text := hmac.New(sha256.New, keyHash[:])
	text.Write([]byte("mac"))
	content, err := aes.NewCipher(row.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sheetField := aes.BlockSize - len(data)%aes.BlockSize
	remark := append([]byte(data), bytes.Repeat([]byte{byte(sheetField)}, sheetField)...)
	sheet := make([]byte, aes.BlockSize)
	rand.Read(sheet)
	cipherOut := make([]byte, len(remark))
	cipher.NewCBCEncrypter(content, sheet).CryptBlocks(cipherOut, remark)
	cipherOut = append(sheet, cipherOut...)
	page := hmac.New(sha256.New, text.Sum(nil))
	page.Write(cipherOut)
	cipherOut = append(cipherOut, page.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
