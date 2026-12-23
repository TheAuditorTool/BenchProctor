// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func EstimateMemberships(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var chunk bytes.Buffer
	chunk.WriteString(headerValue)
	data := chunk.String()
	memoBatch := rand.New(rand.NewSource(time.Now().UnixNano()))
	posting := memoBatch.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", posting)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
