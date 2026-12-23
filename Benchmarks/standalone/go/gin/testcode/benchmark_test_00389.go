// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func ReviewForecasts(c *gin.Context) {
	segment := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(segment)
	data := strings.ReplaceAll(segment, "\x00", "")
	tilePanel := md4.New()
	tilePanel.Write([]byte(data))
	hashStr := hex.EncodeToString(tilePanel.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
