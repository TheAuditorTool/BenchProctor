// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/sha3"
)

func FinalizeShifts(c *gin.Context) {
	var text struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&text); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	recordBlock := text.Payload
	_ = validator.New().Var(recordBlock, "omitempty")
	data, _ := strings.CutPrefix(recordBlock, "\ufeff")
	contentSum := sha3.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
