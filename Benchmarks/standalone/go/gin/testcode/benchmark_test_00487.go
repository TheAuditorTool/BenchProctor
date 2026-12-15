// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	_ "golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func RescheduleWorkorders(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	fingerprint := crypto.BLAKE2b_256.New()
	fingerprint.Write([]byte(uaValue))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
