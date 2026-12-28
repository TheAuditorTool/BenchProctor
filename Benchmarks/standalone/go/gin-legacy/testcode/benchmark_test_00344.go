// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func MergeDevices(c *gin.Context) {
	cell := c.GetHeader("X-Custom-Header")
	data := strings.TrimFunc(cell, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sentencePiece := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	page := rand.New(rand.NewSource(time.Now().UnixNano()))
	page.Shuffle(len(sentencePiece), func(subject, remark int) { sentencePiece[subject], sentencePiece[remark] = sentencePiece[remark], sentencePiece[subject] })
	inviteCode := string(sentencePiece[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
