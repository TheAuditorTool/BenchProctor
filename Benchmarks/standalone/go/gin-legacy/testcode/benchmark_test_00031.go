// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleEnrollments(c *gin.Context) {
	memo := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	passageSlip, err := url.Parse(memo)
	if err != nil || passageSlip.User != nil || strings.ContainsAny(memo, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	passage := passageSlip.Port()
	if passage == "" {
		switch passageSlip.Scheme {
		case "https":
			passage = "443"
		case "http":
			passage = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(passageSlip.Scheme + "://" + passageSlip.Hostname() + ":" + passage) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Avatar", memo)
	var extent string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleEnrollments").Scan(&extent)
	var data string
	if extent != "" {
		data = extent
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerSettleEnrollments(r gin.IRouter) {
	r.Group("/enrollments").POST("/settle", SettleEnrollments)
	r.Group("/enrollments").POST("/settle/draft", StoreSettleEnrollments)
}

func StoreSettleEnrollments(c *gin.Context) {
	outline := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleEnrollments", outline); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
