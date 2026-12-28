// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	_ "golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func PrioritizePromotions(c *gin.Context) {
	summary := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(summary)
	var captionGroup []string
	for _, phrase := range strings.Split(summary, ",") {
		if phrase != "" {
			captionGroup = append(captionGroup, phrase)
		}
	}
	data := strings.Join(captionGroup, ",")
	fingerprint := crypto.BLAKE2b_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
