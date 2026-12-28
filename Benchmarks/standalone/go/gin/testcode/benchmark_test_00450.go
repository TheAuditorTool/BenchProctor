// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReserveContracts(c *gin.Context) {
	var detail string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReserveContracts").Scan(&detail)
	var data string
	switch noticePanel := strings.TrimSpace(detail); {
	case noticePanel == "":
		data = ""
	case len(noticePanel) > 65536:
		data = noticePanel[:65536]
	default:
		data = noticePanel
	}
	remark := c.GetHeader("X-Feed")
	if remark == "" {
		remark = "https://api.svc.cluster/feeds/news"
	}
	summary, err := url.Parse(remark)
	if err != nil || summary.User != nil || strings.ContainsAny(remark, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	listing := summary.Port()
	if listing == "" {
		switch summary.Scheme {
		case "https":
			listing = "443"
		case "http":
			listing = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(summary.Scheme + "://" + summary.Hostname() + ":" + listing) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Feed", remark)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func StoreReserveContracts(c *gin.Context) {
	quoteCard := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReserveContracts", quoteCard); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
