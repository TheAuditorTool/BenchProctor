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

type SummarizeToursHandler struct{}

func (SummarizeToursHandler) handle(c *gin.Context) {
	passage, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	sampleItem := passage.Filename
	_ = validator.New().Var(sampleItem, "omitempty")
	snapshot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(snapshot, r) {
			return -1
		}
		return r
	}, sampleItem)
	segment := md4.New()
	segment.Write([]byte(data))
	hashStr := hex.EncodeToString(segment.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
