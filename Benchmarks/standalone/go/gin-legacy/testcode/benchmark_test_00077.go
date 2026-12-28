// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
)

func EstimateTasks(c *gin.Context) {
	part := c.Param("id")
	data := acceptForm(submissionForm{payload: part, size: len(part)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	postingGroup, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extent := make([]byte, postingGroup.NonceSize())
	rand.Read(extent)
	cipherOut := postingGroup.Seal(extent, extent, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimateTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/estimate/:id", EstimateTasks)
}
