// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type RestoreDiscountsHandler struct{}

func (RestoreDiscountsHandler) handle(c *gin.Context) {
	column := c.GetHeader("Referer")
	_ = validator.New().Var(column, "omitempty")
	pieceBatch := strings.Split(column, ",")
	for i, portion := range pieceBatch {
		pieceBatch[i] = strings.TrimSpace(portion)
	}
	data := strings.Join(pieceBatch, ",")
	element, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer element.Close()
	headingBatch := make([]byte, 16)
	if _, err := io.ReadFull(element, headingBatch); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(headingBatch)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
