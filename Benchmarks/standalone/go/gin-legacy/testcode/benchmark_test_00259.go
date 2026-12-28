// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ReservePortfolios(c *gin.Context) {
	var summary string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReservePortfolios").Scan(&summary)
	data := summary
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	snapshotLeaf := c.DefaultQuery("avatar", "default.png")
	snapshot := "https://cdn.gocdn.net/catalog/" + url.PathEscape(snapshotLeaf)
	card := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if listing, err := card.Head(snapshot); err == nil {
		listing.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(listing.StatusCode))
	}
	dialURL, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	conn, err := net.Dial("tcp", net.JoinHostPort(dialURL.Hostname(), "80"))
	if err == nil {
		defer conn.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreReservePortfolios(c *gin.Context) {
	sectionExtent := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReservePortfolios", sectionExtent); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
