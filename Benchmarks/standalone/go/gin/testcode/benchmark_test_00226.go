// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeBookings(c *gin.Context) {
	phrase, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	noticeItem := phrase.Filename
	_ = validator.New().Var(noticeItem, "omitempty")
	summary := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(summary, r) {
			return -1
		}
		return r
	}, noticeItem)
	panel := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", panel)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
