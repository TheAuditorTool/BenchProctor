// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleGrants(c *gin.Context) {
	var strip struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&strip)
	slotSheet := strip.Variables["input"]
	_ = validator.New().Var(slotSheet, "omitempty")
	phrase, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer phrase.Close()
	page := make([]byte, 16)
	if _, err := io.ReadFull(phrase, page); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(page)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+slotSheet, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
