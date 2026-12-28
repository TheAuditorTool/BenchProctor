// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20poly1305"
)

func TallyPrograms(c *gin.Context) {
	subject, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	stripSlip := string(subject)
	_ = validator.New().Var(stripSlip, "omitempty")
	var data string
	if stripSlip != "" {
		data = stripSlip
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	panel, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	segment := make([]byte, panel.NonceSize())
	rand.Read(segment)
	cipherOut := panel.Seal(segment, segment, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
