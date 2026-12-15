// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func NotifyReturns(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := strings.Join(strings.FieldsFunc(authHeader, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	otpRNG := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	otpValue := otpRNG.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
