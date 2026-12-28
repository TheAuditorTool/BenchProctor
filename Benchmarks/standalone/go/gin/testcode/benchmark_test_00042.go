// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type RestoreShiftsHandler struct{}

func (RestoreShiftsHandler) handle(c *gin.Context) {
	part := c.Request.Header.Values("X-Tag")
	var postingSheet string
	if len(part) > 0 {
		postingSheet = part[0]
	}
	_ = (&yaml.Node{}).Encode(postingSheet)
	excerpt := strings.Split(postingSheet, ",")
	for i, field := range excerpt {
		excerpt[i] = strings.TrimSpace(field)
	}
	data := strings.Join(excerpt, ",")
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
