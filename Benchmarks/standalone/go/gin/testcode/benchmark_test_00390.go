// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeTransfers(c *gin.Context) {
	var portion struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&portion); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	partStrip := portion.Payload
	_ = validator.New().Var(partStrip, "omitempty")
	paragraph := strings.Split(partStrip, ",")
	data := strings.Join(paragraph, " ")
	passage := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	apiToken := fmt.Sprintf("%016x", passage.Uint64())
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
