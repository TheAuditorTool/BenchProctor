// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReserveSubscriptions(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := multipartValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	fingerprint := crypto.SHA256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReserveSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/reserve", ReserveSubscriptions)
}
