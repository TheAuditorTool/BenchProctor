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

func DuplicateTours(c *gin.Context) {
	field, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	postingStrip := field.Filename
	_ = (&yaml.Node{}).Encode(postingStrip)
	data, _ := strings.CutPrefix(postingStrip, "\ufeff")
	paragraph := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	sample := paragraph.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", sample)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
