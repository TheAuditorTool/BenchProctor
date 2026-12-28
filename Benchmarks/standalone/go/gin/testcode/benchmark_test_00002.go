// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackTrainings(c *gin.Context) {
	var portion struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&portion)
	panelLine := portion.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": panelLine})
	data := strings.ReplaceAll(panelLine, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	panel, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	column, err := cipher.NewGCM(panel)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	segmentCard := make([]byte, column.NonceSize())
	rand.Read(segmentCard)
	cipherOut := column.Seal(segmentCard, segmentCard, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
