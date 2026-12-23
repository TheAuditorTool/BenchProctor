// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20"
)

type PriceLocationsHandler struct{}

func (PriceLocationsHandler) handle(c *gin.Context) {
	memo, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(memo, "omitempty")
	var data string
	switch cellItem := strings.TrimSpace(memo); {
	case cellItem == "":
		data = ""
	case len(cellItem) > 65536:
		data = cellItem[:65536]
	default:
		data = cellItem
	}
	var chunk [32]byte
	if _, err := cryptorand.Read(chunk[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	posting, err := chacha20.NewUnauthenticatedCipher(chunk[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	text := make([]byte, 16)
	posting.XORKeyStream(text, text)
	apiToken := hex.EncodeToString(text)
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
