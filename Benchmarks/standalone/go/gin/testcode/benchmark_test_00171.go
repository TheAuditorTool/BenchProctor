// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func ShowDiscounts(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	data := multipartValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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

func registerShowDiscounts(r gin.IRouter) {
	r.Group("/discounts").POST("/show", ShowDiscounts)
}
