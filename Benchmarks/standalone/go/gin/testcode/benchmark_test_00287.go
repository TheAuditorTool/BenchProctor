// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchivePositions(c *gin.Context) {
	passage, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(passage, "omitempty")
	data := passage
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	stripCard := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	portion := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	portion.Shuffle(len(stripCard), func(sample, paragraph int) { stripCard[sample], stripCard[paragraph] = stripCard[paragraph], stripCard[sample] })
	inviteCode := string(stripCard[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
