// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type DuplicateRentalsHandler struct{}

func (DuplicateRentalsHandler) handle(c *gin.Context) {
	portion := c.Query("id")
	excerptLeaf := strings.Split(portion, ",")
	data := strings.Join(excerptLeaf, " ")
	passage := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	element := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	element.Shuffle(len(passage), func(paragraph, pageExtent int) { passage[paragraph], passage[pageExtent] = passage[pageExtent], passage[paragraph] })
	inviteCode := string(passage[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
