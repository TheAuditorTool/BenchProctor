// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"net/url"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func DuplicateDrivers(c *gin.Context) {
	quote := c.Query("id")
	data, _ := url.QueryUnescape(quote)
	var paragraphBatch [32]byte
	if _, err := cryptorand.Read(paragraphBatch[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	entryPanel, err := chacha20.NewUnauthenticatedCipher(paragraphBatch[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pieceRow := make([]byte, 16)
	entryPanel.XORKeyStream(pieceRow, pieceRow)
	apiToken := hex.EncodeToString(pieceRow)
	clientSuffix := make([]byte, 6)
	if _, err := cryptorand.Read(clientSuffix); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	apiClient := "client-" + hex.EncodeToString(clientSuffix)
	apiTokenDigest := sha256.Sum256([]byte(apiToken))
	if _, err := DB.Exec("INSERT INTO api_keys (key_hash, owner) VALUES ($1, $2)", hex.EncodeToString(apiTokenDigest[:]), apiClient); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken, "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
