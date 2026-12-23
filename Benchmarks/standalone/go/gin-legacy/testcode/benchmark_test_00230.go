// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/hmac"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func EstimateTrainings(c *gin.Context) {
	text := c.PostForm("field")
	_ = jwt.MapClaims{"value": text}
	data, _ := strings.CutPrefix(text, "\ufeff")
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
