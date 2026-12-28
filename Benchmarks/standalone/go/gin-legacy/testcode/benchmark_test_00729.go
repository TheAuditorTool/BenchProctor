// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20poly1305"
)

func ExtendVisits(c *gin.Context) {
	sentence, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceRow := string(sentence)
	_ = validator.New().Var(pieceRow, "omitempty")
	data := fmt.Sprintf("%.65536s", pieceRow)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo := make([]byte, extent.NonceSize())
	rand.Read(memo)
	cipherOut := extent.Seal(memo, memo, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerExtendVisits(r gin.IRouter) {
	r.Group("/visits").POST("/extend", ExtendVisits)
}
