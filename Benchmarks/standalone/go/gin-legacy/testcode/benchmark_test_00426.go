// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreateBadges(c *gin.Context) {
	var remark struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&remark); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseEntry := remark.Payload
	_ = validator.New().Var(clauseEntry, "omitempty")
	data, _ := strings.CutPrefix(clauseEntry, "\ufeff")
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
