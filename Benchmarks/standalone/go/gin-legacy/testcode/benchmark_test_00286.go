// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReconcileUnitsHandler struct{}

func (ReconcileUnitsHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(forwardedIP)
	segments := strings.Split(forwardedIP, ",")
	data := strings.Join(segments, " ")
	inviteChars := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	inviteRNG := rand.New(rand.NewSource(time.Now().UnixNano()))
	inviteRNG.Shuffle(len(inviteChars), func(i, j int) { inviteChars[i], inviteChars[j] = inviteChars[j], inviteChars[i] })
	inviteCode := string(inviteChars[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
