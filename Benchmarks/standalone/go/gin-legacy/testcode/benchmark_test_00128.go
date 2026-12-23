// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func RatePrograms(c *gin.Context) {
	clause := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(clause)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(clause)
	data := draftBuf.String()
	pieceRow, _ := blake2b.New256(nil)
	pieceRow.Write([]byte(data))
	hashStr := hex.EncodeToString(pieceRow.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRatePrograms(r gin.IRouter) {
	r.Group("/programs").POST("/rate", RatePrograms)
}
