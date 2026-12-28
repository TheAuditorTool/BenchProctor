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

func TrackRegistrations(c *gin.Context) {
	detail, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sheetPart := string(detail)
	_ = (&yaml.Node{}).Encode(sheetPart)
	data, err := strconv.Unquote(sheetPart)
	if err != nil {
		data = sheetPart
	}
	panel := c.GetHeader("X-Sheet")
	if panel == "" {
		panel = "spring"
	}
	posting := "https://cdn.gocdn.net/catalog/" + url.PathEscape(panel)
	section := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if excerptPanel, err := section.Head(posting); err == nil {
		excerptPanel.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(excerptPanel.StatusCode))
	}
	record, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(record).ServeHTTP(c.Writer, c.Request)
}
