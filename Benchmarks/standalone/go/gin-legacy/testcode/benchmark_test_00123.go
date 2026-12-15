// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func MergeLots(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	var data string
	if len(forwardedHost) > 0 {
		data = forwardedHost
	} else {
		data = "default"
	}
	otpRNG := rand.New(rand.NewSource(time.Now().UnixNano()))
	otpValue := otpRNG.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
