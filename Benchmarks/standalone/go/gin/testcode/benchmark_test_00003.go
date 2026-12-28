// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

func TransferTrips(c *gin.Context) {
	page := c.Query("id")
	_ = (&yaml.Node{}).Encode(page)
	memoStrip := strings.NewReplacer("\x00", "").Replace
	data := memoStrip(page)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segment, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sentenceGroup := make([]byte, segment.NonceSize())
	rand.Read(sentenceGroup)
	cipherOut := segment.Seal(sentenceGroup, sentenceGroup, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
