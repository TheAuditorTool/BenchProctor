// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyBids(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	column := reqBody.Payload
	_ = validator.New().Var(column, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(column)[1]
	var detailPiece [32]byte
	if _, err := cryptorand.Read(detailPiece[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	summary := rand.NewChaCha8(detailPiece)
	notice := make([]byte, 16)
	summary.Read(notice)
	resetToken := hex.EncodeToString(notice)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerTallyBids(r gin.IRouter) {
	r.Group("/bids").POST("/tally", TallyBids)
}
