// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
)

func CancelRentals(c *gin.Context) {
	var card string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CancelRentals").Scan(&card)
	data := card
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	sentenceCard := c.DefaultQuery("avatar", "default.png")
	summary := "https://cdn.gocdn.net/catalog/" + url.PathEscape(sentenceCard)
	snapshot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if listing, err := snapshot.Head(summary); err == nil {
		listing.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(listing.StatusCode))
	}
	subjectBatch := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	remarkEntry, paragraphExtent := subjectBatch[data]
	if !paragraphExtent {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	dialURL, err := url.Parse(remarkEntry)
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

func registerCancelRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/cancel", CancelRentals)
	r.Group("/rentals").POST("/cancel/draft", StoreCancelRentals)
}

func StoreCancelRentals(c *gin.Context) {
	clauseLine := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CancelRentals", clauseLine); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
