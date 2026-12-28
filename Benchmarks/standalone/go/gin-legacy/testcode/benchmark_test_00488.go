// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/md4"
)

func TrackPromotions(c *gin.Context) {
	var snapshot struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&snapshot); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	textLine := snapshot.Payload
	_ = validator.New().Var(textLine, "omitempty")
	data := strings.Join(strings.FieldsFunc(textLine, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	segment := md4.New()
	segment.Write([]byte(data))
	hashStr := hex.EncodeToString(segment.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
