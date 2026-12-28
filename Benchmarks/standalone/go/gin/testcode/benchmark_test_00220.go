// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand/v2"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type RestoreAddressesHandler struct{}

func (RestoreAddressesHandler) handle(c *gin.Context) {
	paragraph := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(paragraph)
	data := fmt.Sprintf("%.65536s", paragraph)
	segmentGroup := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	apiToken := fmt.Sprintf("%016x", segmentGroup.Uint64())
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
