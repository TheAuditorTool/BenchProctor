// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func NotifyReservations(c *gin.Context) {
	fieldValue := c.PostForm("field")
	data := fieldValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	block := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(block)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
