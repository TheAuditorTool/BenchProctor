// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func ArchiveReviews(c *gin.Context) {
	detail := c.Request.Host
	_ = (&yaml.Node{}).Encode(detail)
	var data string
	if detail != "" {
		data = detail
	}
	textEntry := md4.New()
	textEntry.Write([]byte(data))
	hashStr := hex.EncodeToString(textEntry.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
