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

func PinPurchases(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	var segment bytes.Buffer
	segment.WriteString(hostValue)
	data := segment.String()
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
