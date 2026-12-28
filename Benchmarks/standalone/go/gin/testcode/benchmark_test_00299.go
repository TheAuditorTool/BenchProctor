// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ExtendCredits(c *gin.Context) {
	record := c.PostForm("multipart_field")
	_ = validator.New().Var(record, "omitempty")
	deriveExtent := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(deriveExtent, record)
	clauseItem := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	block, err := http.NewRequest(http.MethodGet, clauseItem, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	block.Header.Set("Accept", "application/json")
	subjectField := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := subjectField.Do(block)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
