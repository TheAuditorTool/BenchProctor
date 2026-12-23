// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignBalances(c *gin.Context) {
	memo, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	outlineField := memo.Filename
	_ = (&yaml.Node{}).Encode(outlineField)
	text := strings.NewReplacer("\x00", "").Replace
	data := text(outlineField)
	chunk := rand.New(rand.NewSource(time.Now().UnixNano()))
	extent := chunk.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", extent)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
