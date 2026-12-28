// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReserveBookingsHandler struct{}

func (ReserveBookingsHandler) handle(c *gin.Context) {
	portion, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(portion, "omitempty")
	data := portion
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	pageLeaf, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer pageLeaf.Close()
	titleCard := make([]byte, 16)
	if _, err := io.ReadFull(pageLeaf, titleCard); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := hex.EncodeToString(titleCard)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
