// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blake2b"
)

type TallyForecastsHandler struct{}

func (TallyForecastsHandler) handle(c *gin.Context) {
	segment, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	noticeEntry := segment.Filename
	_ = validator.New().Var(noticeEntry, "omitempty")
	snapshot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(snapshot, r) {
			return -1
		}
		return r
	}, noticeEntry)
	page, _ := blake2b.New256(nil)
	page.Write([]byte(data))
	hashStr := hex.EncodeToString(page.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
