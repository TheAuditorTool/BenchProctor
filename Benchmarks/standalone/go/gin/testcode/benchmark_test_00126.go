// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailVouchers(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	segments := strings.Split(originValue, ",")
	data := strings.Join(segments, " ")
	var inviteBytesSeed [32]byte
	if _, err := cryptorand.Read(inviteBytesSeed[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteBytesGen := rand.NewChaCha8(inviteBytesSeed)
	inviteBytes := make([]byte, 16)
	inviteBytesGen.Read(inviteBytes)
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
