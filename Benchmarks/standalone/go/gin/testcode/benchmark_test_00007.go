// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TrackMilestones(c *gin.Context) {
	subject := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(subject)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(subject)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	snapshotExtent, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page, err := cipher.NewGCM(snapshotExtent)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	field := make([]byte, page.NonceSize())
	rand.Read(field)
	cipherOut := page.Seal(field, field, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
