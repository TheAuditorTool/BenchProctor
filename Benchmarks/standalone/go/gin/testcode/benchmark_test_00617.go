// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PublishSegments(c *gin.Context) {
	var sheet struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&sheet)
	titleGroup := sheet.Variables["input"]
	data := titleGroup
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
