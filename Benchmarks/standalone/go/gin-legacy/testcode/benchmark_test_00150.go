// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreatePrescriptions(c *gin.Context) {
	snapshot := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	paragraphLeaf, err := url.Parse(snapshot)
	if err != nil || paragraphLeaf.User != nil || strings.ContainsAny(snapshot, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	passage := paragraphLeaf.Port()
	if passage == "" {
		switch paragraphLeaf.Scheme {
		case "https":
			passage = "443"
		case "http":
			passage = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(paragraphLeaf.Scheme + "://" + paragraphLeaf.Hostname() + ":" + passage) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Avatar", snapshot)
	var extent string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CreatePrescriptions").Scan(&extent)
	var data string
	if extent != "" {
		data = extent
	}
	outline := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	headingCard, slot := outline[data]
	if !slot {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(headingCard, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerCreatePrescriptions(r gin.IRouter) {
	r.Group("/prescriptions").POST("/create", CreatePrescriptions)
	r.Group("/prescriptions").POST("/create/draft", StoreCreatePrescriptions)
}

func StoreCreatePrescriptions(c *gin.Context) {
	memo := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CreatePrescriptions", memo); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
