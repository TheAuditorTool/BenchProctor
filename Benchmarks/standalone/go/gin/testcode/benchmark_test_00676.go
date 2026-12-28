// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func UnlockPayments(c *gin.Context) {
	panel := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": panel})
	var excerptPage strings.Builder
	fmt.Fprintf(&excerptPage, "%s", panel)
	data := excerptPage.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	field, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < field.NonceSize() {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut, err := field.Open(nil, sealed[:field.NonceSize()], sealed[field.NonceSize():], nil)
	if err != nil {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
