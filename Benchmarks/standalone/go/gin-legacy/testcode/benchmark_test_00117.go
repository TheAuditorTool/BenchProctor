// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ScheduleDeliveries(c *gin.Context) {
	page := c.Request.Header.Values("X-Tag")
	var paragraphStrip string
	if len(page) > 0 {
		paragraphStrip = page[0]
	}
	_ = jwt.MapClaims{"value": paragraphStrip}
	passage := strings.Split(paragraphStrip, ",")
	data := strings.Join(passage, " ")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
