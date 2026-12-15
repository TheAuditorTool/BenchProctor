// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmFulfillments(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	data := strings.Join(strings.FieldsFunc(forwardedHost, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	inviteChars := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	inviteRNG := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	inviteRNG.Shuffle(len(inviteChars), func(i, j int) { inviteChars[i], inviteChars[j] = inviteChars[j], inviteChars[i] })
	inviteCode := string(inviteChars[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
