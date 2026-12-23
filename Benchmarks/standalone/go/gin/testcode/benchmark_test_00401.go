// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReopenVenues(c *gin.Context) {
	sheet := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(sheet)
	var titleEntry strings.Builder
	fmt.Fprintf(&titleEntry, "%s", sheet)
	data := titleEntry.String()
	note := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	summary := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	summary.Shuffle(len(note), func(notice, blockLine int) { note[notice], note[blockLine] = note[blockLine], note[notice] })
	inviteCode := string(note[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
