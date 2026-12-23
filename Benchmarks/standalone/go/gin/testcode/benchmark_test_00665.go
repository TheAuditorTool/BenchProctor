// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitWishlists(c *gin.Context) {
	column, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(column)
	pieceUnit := strings.Split(column, ",")
	for i, snapshot := range pieceUnit {
		pieceUnit[i] = strings.TrimSpace(snapshot)
	}
	data := strings.Join(pieceUnit, ",")
	var title [32]byte
	if _, err := cryptorand.Read(title[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sheet := rand.NewChaCha8(title)
	sectionStack := make([]byte, 8)
	sheet.Read(sectionStack)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(sectionStack)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
