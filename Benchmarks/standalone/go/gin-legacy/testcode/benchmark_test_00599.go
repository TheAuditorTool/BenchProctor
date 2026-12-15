// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blake2b"
)

func ScheduleRegistrations(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(refererValue)
	data := draftBuf.String()
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerScheduleRegistrations(r gin.IRouter) {
	r.Group("/registrations").POST("/schedule", ScheduleRegistrations)
}
