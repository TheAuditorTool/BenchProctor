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

type ExtendBookingsHandler struct{}

func (ExtendBookingsHandler) handle(c *gin.Context) {
	snapshot, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(snapshot)
	rowPart := strings.Split(snapshot, ",")
	for i, column := range rowPart {
		rowPart[i] = strings.TrimSpace(column)
	}
	data := strings.Join(rowPart, ",")
	note := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	title := note.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", title)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
