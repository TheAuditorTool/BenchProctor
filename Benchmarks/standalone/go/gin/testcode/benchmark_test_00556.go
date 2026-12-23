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

func ResumeFulfillments(c *gin.Context) {
	tile := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(tile)
	data := strings.ReplaceAll(tile, "\x00", "")
	entryBlock, _ := blake2b.New256(nil)
	entryBlock.Write([]byte(data))
	hashStr := hex.EncodeToString(entryBlock.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
