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
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankBenefits(c *gin.Context) {
	notice := c.Request.Host
	_, _ = bson.Marshal(bson.M{"value": notice})
	cardItem := strings.Split(notice, ",")
	data := strings.Join(cardItem, " ")
	column := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	apiToken := fmt.Sprintf("%016x", column.Uint64())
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

func registerRankBenefits(r gin.IRouter) {
	r.Group("/benefits").POST("/rank", RankBenefits)
}
