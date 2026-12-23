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
)

func DuplicateLeads(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	var paragraph strings.Builder
	fmt.Fprintf(&paragraph, "%s", forwardedHost)
	data := paragraph.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	noticeEntry, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := make([]byte, noticeEntry.NonceSize())
	rand.Read(subject)
	cipherOut := noticeEntry.Seal(subject, subject, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
