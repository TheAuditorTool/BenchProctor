// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type TallyEnrollmentsHandler struct{}

func (TallyEnrollmentsHandler) handle(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	switch trimmed := strings.TrimSpace(headerValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	var tokenBytesSeed [32]byte
	if _, err := cryptorand.Read(tokenBytesSeed[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	tokenBytesGen := rand.NewChaCha8(tokenBytesSeed)
	tokenBytes := make([]byte, 16)
	tokenBytesGen.Read(tokenBytes)
	apiToken := hex.EncodeToString(tokenBytes)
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
	c.JSON(http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken})
}
