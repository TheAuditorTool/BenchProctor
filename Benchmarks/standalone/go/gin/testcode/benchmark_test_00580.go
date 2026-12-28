// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func LockAllocations(c *gin.Context) {
	var summary string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:LockAllocations").Scan(&summary)
	var data string
	switch itemLot := strings.TrimSpace(summary); {
	case itemLot == "":
		data = ""
	case len(itemLot) > 65536:
		data = itemLot[:65536]
	default:
		data = itemLot
	}
	textLeaf := c.GetHeader("X-Feed")
	if textLeaf == "" {
		textLeaf = "https://api.svc.cluster/feeds/news"
	}
	sentencePage, err := url.Parse(textLeaf)
	if err != nil || sentencePage.User != nil || strings.ContainsAny(textLeaf, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	topicTile := sentencePage.Port()
	if topicTile == "" {
		switch sentencePage.Scheme {
		case "https":
			topicTile = "443"
		case "http":
			topicTile = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(sentencePage.Scheme + "://" + sentencePage.Hostname() + ":" + topicTile) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Feed", textLeaf)
	noteRecord := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	blockPiece, itemSlip := noteRecord[data]
	if !itemSlip {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(blockPiece, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func StoreLockAllocations(c *gin.Context) {
	sectionLot := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:LockAllocations", sectionLot); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
