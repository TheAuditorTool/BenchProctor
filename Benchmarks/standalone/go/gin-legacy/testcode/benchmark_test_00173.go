// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ApproveTasks(c *gin.Context) {
	var fragment string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveTasks").Scan(&fragment)
	data := fragment
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	quoteRecord := c.GetHeader("X-Listing")
	if quoteRecord == "" {
		quoteRecord = "catalog"
	}
	caption := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	item, notice := caption[quoteRecord]
	if !notice {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	summaryEntry := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if row, err := summaryEntry.Head(item); err == nil {
		row.Body.Close()
		c.Header("X-Listing-Status", strconv.Itoa(row.StatusCode))
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/approve", ApproveTasks)
	r.Group("/tasks").POST("/approve/draft", StoreApproveTasks)
}

func StoreApproveTasks(c *gin.Context) {
	posting := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveTasks", posting); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
