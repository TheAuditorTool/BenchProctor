// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivatePackages(c *gin.Context) {
	note := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(note)
	var partRecord strings.Builder
	fmt.Fprintf(&partRecord, "%s", note)
	data := partRecord.String()
	var notice [32]byte
	if _, err := cryptorand.Read(notice[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sheet := rand.NewChaCha8(notice)
	title := make([]byte, 16)
	sheet.Read(title)
	inviteCode := hex.EncodeToString(title)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
