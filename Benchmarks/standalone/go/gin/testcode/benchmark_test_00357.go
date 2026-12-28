// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func AssignLoans(c *gin.Context) {
	portion := c.GetHeader("X-Custom-Header")
	data := strings.Join(strings.FieldsFunc(portion, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var slotStack [32]byte
	if _, err := cryptorand.Read(slotStack[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	paragraph := rand.NewChaCha8(slotStack)
	passage := make([]byte, 16)
	paragraph.Read(passage)
	inviteCode := hex.EncodeToString(passage)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerAssignLoans(r gin.IRouter) {
	r.Group("/loans").POST("/assign", AssignLoans)
}
