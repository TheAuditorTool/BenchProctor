// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"math/rand/v2"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

type PlanEstimatesHandler struct{}

func (PlanEstimatesHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	sheet := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	slotSlip := sheet.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", slotSlip)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+rawBody, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
