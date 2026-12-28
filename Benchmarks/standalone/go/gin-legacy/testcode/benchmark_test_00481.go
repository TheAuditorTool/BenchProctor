// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmAgreements(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var data string
	if hostValue != "" {
		data = hostValue
	}
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
