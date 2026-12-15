// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PublishVisits(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(authHeader)
	data := draftBuf.String()
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer urandom.Close()
	buf := make([]byte, 32)
	if _, err := io.ReadFull(urandom, buf); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetToken := hex.EncodeToString(buf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}
