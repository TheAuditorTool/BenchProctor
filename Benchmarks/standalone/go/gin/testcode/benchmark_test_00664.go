// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmSubscriptions(c *gin.Context) {
	element := c.GetHeader("X-Sheet")
	if element == "" {
		element = "spring"
	}
	outlineSlip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(element)
	entry := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if phrase, err := entry.Head(outlineSlip); err == nil {
		phrase.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(phrase.StatusCode))
	}
	detail := c.GetHeader("Origin")
	_ = validator.New().Var(detail, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(detail)
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
