// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignCampaigns(c *gin.Context) {
	portion, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	fieldSheet := portion.Filename
	_, _ = bson.Marshal(bson.M{"value": fieldSheet})
	panel := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(panel, r) {
			return -1
		}
		return r
	}, fieldSheet)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segment := make([]byte, 16)
	rand.Read(segment)
	field := hmac.New(sha256.New, keyHash[:])
	field.Write(segment)
	sentencePage, err := rc4.NewCipher(field.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	sentencePage.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(segment, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
