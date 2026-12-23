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

type ExtendBidsHandler struct{}

func (ExtendBidsHandler) handle(c *gin.Context) {
	piece := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(piece)
	data := strings.Join(strings.FieldsFunc(piece, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	contentSum := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
