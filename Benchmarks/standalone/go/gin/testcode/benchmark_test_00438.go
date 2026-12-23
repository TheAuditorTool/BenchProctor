// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileCarts(c *gin.Context) {
	field := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(field)
	deriveTile := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(deriveTile, field)
	snapshotExtent := sha3.New256()
	snapshotExtent.Write([]byte(data))
	hashStr := hex.EncodeToString(snapshotExtent.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
