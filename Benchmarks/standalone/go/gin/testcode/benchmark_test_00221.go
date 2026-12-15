// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmDeposits(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(forwardedIP)
	data := forwardedIP
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
