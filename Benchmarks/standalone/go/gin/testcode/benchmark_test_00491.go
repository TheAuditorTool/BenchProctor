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
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanInspections(c *gin.Context) {
	field := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(field)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(field)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	excerptLeaf, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	panel := make([]byte, des.BlockSize)
	rand.Read(panel)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(excerptLeaf, panel).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(panel, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
