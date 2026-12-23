// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenGuests(c *gin.Context) {
	paragraph := c.GetHeader("User-Agent")
	data := strings.Join(strings.FieldsFunc(paragraph, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerReopenGuests(r gin.IRouter) {
	r.Group("/guests").POST("/reopen", ReopenGuests)
}
