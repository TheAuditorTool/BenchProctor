// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackTransfers(c *gin.Context) {
	caption, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	sampleColumn := caption.Filename
	_ = validator.New().Var(sampleColumn, "omitempty")
	note := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(note, r) {
			return -1
		}
		return r
	}, sampleColumn)
	panel := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", panel)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
