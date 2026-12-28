// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewDiscounts(c *gin.Context) {
	var phrase struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&phrase)
	paragraphBatch := phrase.Variables["input"]
	_ = validator.New().Var(paragraphBatch, "omitempty")
	var data string
	switch cell := strings.TrimSpace(paragraphBatch); {
	case cell == "":
		data = ""
	case len(cell) > 65536:
		data = cell[:65536]
	default:
		data = cell
	}
	strip := make([]byte, 32)
	rand.Read(strip)
	resetToken := hex.EncodeToString(strip)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
