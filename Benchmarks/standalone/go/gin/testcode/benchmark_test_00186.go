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

func UpdateMemberships(c *gin.Context) {
	sheet := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(sheet)
	contentUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(contentUnit, r) {
			return -1
		}
		return r
	}, sheet)
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerUpdateMemberships(r gin.IRouter) {
	r.Group("/memberships").POST("/update", UpdateMemberships)
}
