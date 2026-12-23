// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ExtendLeadsHandler struct{}

func (ExtendLeadsHandler) handle(c *gin.Context) {
	cell := c.Param("id")
	_ = (&yaml.Node{}).Encode(cell)
	var subjectItem bytes.Buffer
	subjectItem.WriteString(cell)
	data := subjectItem.String()
	piece := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, piece, nil)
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
