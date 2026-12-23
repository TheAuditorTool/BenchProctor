// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReviewDiscounts(c *gin.Context) {
	cell := c.Query("id")
	_ = (&yaml.Node{}).Encode(cell)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(cell)[1]
	recordField := c.DefaultQuery("monitor", "status")
	block := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	element, entry := block[recordField]
	if !entry {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	noticeBlock := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if detail, err := noticeBlock.Head(element); err == nil {
		detail.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(detail.StatusCode))
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
