// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeTickets(c *gin.Context) {
	var passage struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&passage); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sheetStrip := passage.Payload
	_ = validator.New().Var(sheetStrip, "omitempty")
	sample := strings.Split(sheetStrip, ",")
	data := strings.Join(sample, " ")
	var paragraph [32]byte
	if _, err := cryptorand.Read(paragraph[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	column := rand.NewChaCha8(paragraph)
	passageEntry := make([]byte, 16)
	column.Read(passageEntry)
	apiToken := hex.EncodeToString(passageEntry)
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
