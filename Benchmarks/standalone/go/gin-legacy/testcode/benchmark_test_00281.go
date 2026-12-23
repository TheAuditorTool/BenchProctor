// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeAddresses(c *gin.Context) {
	var text struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&text); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cellLeaf := text.Item.Value
	_ = jwt.MapClaims{"value": cellLeaf}
	data := strings.ReplaceAll(cellLeaf, "\x00", "")
	chunk := rand.New(rand.NewSource(time.Now().UnixNano()))
	posting := chunk.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", posting)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerSummarizeAddresses(r gin.IRouter) {
	r.Group("/addresses").POST("/summarize", SummarizeAddresses)
}
