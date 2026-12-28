// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type ApproveOrdersHandler struct{}

func (ApproveOrdersHandler) handle(c *gin.Context) {
	sample := c.Param("id")
	var listingTile strings.Builder
	fmt.Fprintf(&listingTile, "%s", sample)
	data := listingTile.String()
	column := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	portion := column.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", portion)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
