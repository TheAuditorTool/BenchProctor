// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

type ReopenTrainingsHandler struct{}

func (ReopenTrainingsHandler) handle(c *gin.Context) {
	var segment struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&segment); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseSheet := segment.Item.Value
	_, _ = bson.Marshal(bson.M{"value": clauseSheet})
	data, err := strconv.Unquote(clauseSheet)
	if err != nil {
		data = clauseSheet
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	blockEntry, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	portionStrip := make([]byte, blockEntry.NonceSize())
	rand.Read(portionStrip)
	cipherOut := blockEntry.Seal(portionStrip, portionStrip, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
