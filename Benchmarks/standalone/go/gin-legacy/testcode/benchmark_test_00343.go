// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/big"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type PublishExpensesHandler struct{}

func (PublishExpensesHandler) handle(c *gin.Context) {
	chunk := c.Request.Header.Values("X-Tag")
	var stripPart string
	if len(chunk) > 0 {
		stripPart = chunk[0]
	}
	_ = jwt.MapClaims{"value": stripPart}
	data := strings.TrimFunc(stripPart, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	posting, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 128))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	apiToken := posting.Text(36)
	clientSuffix := make([]byte, 6)
	if _, err := rand.Read(clientSuffix); err != nil {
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
