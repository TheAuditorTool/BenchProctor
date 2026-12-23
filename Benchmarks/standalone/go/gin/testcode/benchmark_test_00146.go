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

func EstimatePayouts(c *gin.Context) {
	block := c.GetHeader("X-Sheet")
	if block == "" {
		block = "spring"
	}
	slotStack := "https://cdn.gocdn.net/catalog/" + url.PathEscape(block)
	cell := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if piece, err := cell.Head(slotStack); err == nil {
		piece.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(piece.StatusCode))
	}
	detail := c.GetHeader("Origin")
	_ = validator.New().Var(detail, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(detail)
	noticeBatch := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	element, entry := noticeBatch[data]
	if !entry {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	upstreamReq, err := http.NewRequest(http.MethodGet, element, nil)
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
