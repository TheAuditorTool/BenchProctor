// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type TrackArticlesHandler struct{}

func (TrackArticlesHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	phrase := reqBody.Item.Value
	data := strings.TrimFunc(phrase, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	requested, _ := strconv.Atoi(data)
	excerptBatch := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(excerptBatch)))
}
