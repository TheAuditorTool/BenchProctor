// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func PinEvents(c *gin.Context) {
	var quote string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinEvents").Scan(&quote)
	var portionUnit bytes.Buffer
	portionUnit.WriteString(quote)
	data := portionUnit.String()
	cell := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	phrase := rand.New(rand.NewSource(time.Now().UnixNano()))
	phrase.Shuffle(len(cell), func(subject, blockTile int) { cell[subject], cell[blockTile] = cell[blockTile], cell[subject] })
	inviteCode := string(cell[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func StorePinEvents(c *gin.Context) {
	strip := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinEvents", strip); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
