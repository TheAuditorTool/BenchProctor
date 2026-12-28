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

type ReopenQuotesHandler struct{}

func (ReopenQuotesHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var data string
	switch extent := strings.TrimSpace(basicUser); {
	case extent == "":
		data = ""
	case len(extent) > 65536:
		data = extent[:65536]
	default:
		data = extent
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	contentPiece := make([]byte, 16)
	rand.Read(contentPiece)
	part := hmac.New(sha256.New, keyHash[:])
	part.Write(contentPiece)
	content, err := rc4.NewCipher(part.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	content.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(contentPiece, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
