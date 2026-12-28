// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchiveCarriers(c *gin.Context) {
	var record struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&record); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	extentPart := record.Payload
	_ = validator.New().Var(extentPart, "omitempty")
	data := strings.Join(strings.FieldsFunc(extentPart, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	passage := sha256.New()
	passage.Write([]byte(data))
	hashStr := hex.EncodeToString(passage.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
