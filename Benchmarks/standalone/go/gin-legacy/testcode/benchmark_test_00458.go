// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UpdateItineraries(c *gin.Context) {
	subject := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": subject}
	recordSheet := context.WithValue(context.Background(), ctxKey("request_value"), subject)
	data, _ := recordSheet.Value(ctxKey("request_value")).(string)
	phrase := rand.New(rand.NewSource(time.Now().UnixNano()))
	apiToken := fmt.Sprintf("%016x", phrase.Uint64())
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

func registerUpdateItineraries(r gin.IRouter) {
	r.Group("/itineraries").POST("/update", UpdateItineraries)
}
