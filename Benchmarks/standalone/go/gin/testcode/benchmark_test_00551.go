// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockDeposits(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	var title bytes.Buffer
	title.WriteString(nestedValue)
	data := title.String()
	postingLeaf := make([]byte, 32)
	rand.Read(postingLeaf)
	resetToken := hex.EncodeToString(postingLeaf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

func registerLockDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/lock", LockDeposits)
}
