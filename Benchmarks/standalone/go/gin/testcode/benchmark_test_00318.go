// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ArchiveReceipts(c *gin.Context) {
	panel := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(panel)
	var clauseUnit []string
	for _, phrase := range strings.Split(panel, ",") {
		if phrase != "" {
			clauseUnit = append(clauseUnit, phrase)
		}
	}
	data := strings.Join(clauseUnit, ",")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
