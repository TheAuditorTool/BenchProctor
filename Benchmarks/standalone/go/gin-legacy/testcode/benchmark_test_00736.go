// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowLessons(c *gin.Context) {
	strip := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(strip)
	var clauseEntry strings.Builder
	fmt.Fprintf(&clauseEntry, "%s", strip)
	data := clauseEntry.String()
	phrase := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	quote := rand.New(rand.NewSource(time.Now().UnixNano()))
	quote.Shuffle(len(phrase), func(page, summaryPiece int) { phrase[page], phrase[summaryPiece] = phrase[summaryPiece], phrase[page] })
	inviteCode := string(phrase[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
