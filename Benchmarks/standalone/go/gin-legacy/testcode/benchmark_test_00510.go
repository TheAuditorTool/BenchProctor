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
	"github.com/go-playground/validator/v10"
)

func SuspendPayments(c *gin.Context) {
	note := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(note, "omitempty")
	data := strings.ReplaceAll(note, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	rowUnit, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := make([]byte, des.BlockSize)
	rand.Read(subject)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(rowUnit, subject).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(subject, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSuspendPayments(r gin.IRouter) {
	r.Group("/payments").POST("/suspend", SuspendPayments)
}
