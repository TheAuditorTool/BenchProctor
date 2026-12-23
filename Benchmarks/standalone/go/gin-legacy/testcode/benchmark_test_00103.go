// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DetailVehicles(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := strings.TrimFunc(authHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	extent := rand.New(rand.NewSource(time.Now().UnixNano()))
	apiToken := fmt.Sprintf("%016x", extent.Uint64())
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

func registerDetailVehicles(r gin.IRouter) {
	r.Group("/vehicles").POST("/detail", DetailVehicles)
}
