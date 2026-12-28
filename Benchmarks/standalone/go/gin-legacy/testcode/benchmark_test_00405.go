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

func PlanTenants(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var data string
	if hostValue != "" {
		data = hostValue
	}
	fingerprint := crypto.BLAKE2b_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
