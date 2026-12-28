// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

func SuspendCollections(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	element := context.WithValue(context.Background(), ctxKey("request_value"), basicUser)
	data, _ := element.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cellItem, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	content := make([]byte, cellItem.NonceSize())
	rand.Read(content)
	cipherOut := cellItem.Seal(content, content, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
