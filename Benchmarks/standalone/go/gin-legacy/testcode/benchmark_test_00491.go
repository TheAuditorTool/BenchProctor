// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmTerms(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fieldValue)[1]
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
