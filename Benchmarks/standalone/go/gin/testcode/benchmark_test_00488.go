// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeDevices(c *gin.Context) {
	sheet := c.Request.Header.Values("X-Tag")
	var paragraphField string
	if len(sheet) > 0 {
		paragraphField = sheet[0]
	}
	_, _ = bson.Marshal(bson.M{"value": paragraphField})
	notice := strings.Split(paragraphField, ",")
	for i, draft := range notice {
		notice[i] = strings.TrimSpace(draft)
	}
	data := strings.Join(notice, ",")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
