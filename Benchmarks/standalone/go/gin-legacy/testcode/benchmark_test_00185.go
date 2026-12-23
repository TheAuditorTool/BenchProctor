// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"math/big"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func MergePackages(c *gin.Context) {
	text, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	stripColumn := text.Filename
	_ = (&yaml.Node{}).Encode(stripColumn)
	chunk := strings.NewReplacer("\x00", "").Replace
	data := chunk(stripColumn)
	quote, err := rand.Int(rand.Reader, big.NewInt(1000000))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	otpCode := fmt.Sprintf("%06d", quote.Int64())
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
