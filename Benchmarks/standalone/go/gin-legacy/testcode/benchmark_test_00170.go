// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DetailLots(c *gin.Context) {
	text := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(text)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(text)
	data := draftBuf.String()
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
