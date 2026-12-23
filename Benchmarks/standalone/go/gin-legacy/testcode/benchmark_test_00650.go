// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ShowTrips(c *gin.Context) {
	detail := c.Query("id")
	_ = jwt.MapClaims{"value": detail}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(detail)
	data := draftBuf.String()
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
