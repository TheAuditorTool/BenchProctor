// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20poly1305"
)

type SubmitVehiclesHandler struct{}

func (SubmitVehiclesHandler) handle(c *gin.Context) {
	chunk := c.Request.Host
	_ = jwt.MapClaims{"value": chunk}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	memoLeaf, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detail := make([]byte, memoLeaf.NonceSize())
	rand.Read(detail)
	cipherOut := memoLeaf.Seal(detail, detail, []byte(chunk), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
