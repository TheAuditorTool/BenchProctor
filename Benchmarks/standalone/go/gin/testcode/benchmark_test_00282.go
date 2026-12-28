// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CancelDepositsHandler struct{}

func (CancelDepositsHandler) handle(c *gin.Context) {
	section, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	noticeLeaf := string(section)
	_ = (&yaml.Node{}).Encode(noticeLeaf)
	data, err := strconv.Unquote(noticeLeaf)
	if err != nil {
		data = noticeLeaf
	}
	detail := c.GetHeader("X-Sheet")
	if detail == "" {
		detail = "spring"
	}
	panel := "https://cdn.gocdn.net/catalog/" + url.PathEscape(detail)
	posting := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if summaryBatch, err := posting.Head(panel); err == nil {
		summaryBatch.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(summaryBatch.StatusCode))
	}
	cellSheet := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	draftLine, err := url.Parse(cellSheet)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(draftLine).ServeHTTP(c.Writer, c.Request)
}
