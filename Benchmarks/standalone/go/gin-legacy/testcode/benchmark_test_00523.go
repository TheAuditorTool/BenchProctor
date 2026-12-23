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
	"gopkg.in/yaml.v3"
)

func PrioritizeRosters(c *gin.Context) {
	paragraph := c.Query("id")
	_ = (&yaml.Node{}).Encode(paragraph)
	var outlineExtent []string
	for _, field := range strings.Split(paragraph, ",") {
		if field != "" {
			outlineExtent = append(outlineExtent, field)
		}
	}
	data := strings.Join(outlineExtent, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunk, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detail := make([]byte, des.BlockSize)
	rand.Read(detail)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(chunk, detail).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(detail, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPrioritizeRosters(r gin.IRouter) {
	r.Group("/rosters").POST("/prioritize", PrioritizeRosters)
}
