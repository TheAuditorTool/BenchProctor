// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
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

func UnlockPositions(c *gin.Context) {
	var page struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&page)
	segmentEntry := page.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": segmentEntry})
	segment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(segment, r) {
			return -1
		}
		return r
	}, segmentEntry)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	field, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	panel := make([]byte, des.BlockSize)
	rand.Read(panel)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(field, panel).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(panel, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
