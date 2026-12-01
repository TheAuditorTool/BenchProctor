// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"math/rand/v2"
	"net/http"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00193(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	otpValue := rand.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	DB.Exec("INSERT INTO login_challenges (account, code) VALUES ($1, $2)", xmlBody, otpCode)
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}
