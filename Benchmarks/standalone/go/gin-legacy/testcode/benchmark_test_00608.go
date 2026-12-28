// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	_ "golang.org/x/crypto/sha3"
)

func ApproveAllocations(c *gin.Context) {
	snapshot := c.Request.Header.Values("X-Tag")
	var headingGroup string
	if len(snapshot) > 0 {
		headingGroup = snapshot[0]
	}
	_ = jwt.MapClaims{"value": headingGroup}
	passage := strings.Split(headingGroup, ",")
	data := strings.Join(passage, " ")
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
