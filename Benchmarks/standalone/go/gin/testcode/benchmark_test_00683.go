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
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendAddresses(c *gin.Context) {
	summary := c.Request.Host
	_, _ = bson.Marshal(bson.M{"value": summary})
	cellExtent := strings.Split(summary, ",")
	data := strings.Join(cellExtent, " ")
	var title [32]byte
	if _, err := cryptorand.Read(title[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	note := rand.NewChaCha8(title)
	snapshot := make([]byte, 16)
	note.Read(snapshot)
	apiToken := hex.EncodeToString(snapshot)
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
