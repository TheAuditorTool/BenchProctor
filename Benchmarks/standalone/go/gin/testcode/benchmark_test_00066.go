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

func RestoreFulfillments(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	data := strings.TrimFunc(uaValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
