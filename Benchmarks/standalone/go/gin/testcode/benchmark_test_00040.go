// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func NotifyWorkorders(c *gin.Context) {
	tile := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(tile)
	sampleTile := strings.NewReplacer("\x00", "").Replace
	data := sampleTile(tile)
	draft := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(draft[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
