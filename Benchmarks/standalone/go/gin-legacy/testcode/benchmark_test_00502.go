// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func RescheduleClaims(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	text := strings.NewReplacer("\x00", "").Replace
	data := text(headerValue)
	summaryGroup := rand.New(rand.NewSource(time.Now().UnixNano()))
	quote := summaryGroup.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", quote)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
