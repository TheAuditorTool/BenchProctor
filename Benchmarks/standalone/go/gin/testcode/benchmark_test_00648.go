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
	"gopkg.in/yaml.v3"
)

func BatchDeposits(c *gin.Context) {
	page := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(page)
	data := strings.Join(strings.FieldsFunc(page, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	noticePage := make([]byte, 16)
	rand.Read(noticePage)
	segment := hmac.New(sha256.New, keyHash[:])
	segment.Write(noticePage)
	subject, err := rc4.NewCipher(segment.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	subject.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(noticePage, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
