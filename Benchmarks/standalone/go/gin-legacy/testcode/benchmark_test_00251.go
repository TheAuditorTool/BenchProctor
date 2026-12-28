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

type ScheduleInstallmentsHandler struct{}

func (ScheduleInstallmentsHandler) handle(c *gin.Context) {
	extent := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(extent)
	data := strings.ReplaceAll(extent, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slotRecord, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	clause := make([]byte, slotRecord.NonceSize())
	rand.Read(clause)
	cipherOut := slotRecord.Seal(clause, clause, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
