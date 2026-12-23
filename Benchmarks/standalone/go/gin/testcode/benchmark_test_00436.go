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
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveVisits(c *gin.Context) {
	row := c.GetHeader("Authorization")
	_, _ = bson.Marshal(bson.M{"value": row})
	data := strings.Join(strings.FieldsFunc(row, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	noticeUnit, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	text := make([]byte, des.BlockSize)
	rand.Read(text)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(noticeUnit, text).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(text, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
