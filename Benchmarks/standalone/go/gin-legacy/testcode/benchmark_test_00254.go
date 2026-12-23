// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ReconcilePartners(c *gin.Context) {
	var caption string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReconcilePartners").Scan(&caption)
	data := caption
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	draftSlip := c.GetHeader("X-Listing")
	if draftSlip == "" {
		draftSlip = "catalog"
	}
	notice := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	row, cellUnit := notice[draftSlip]
	if !cellUnit {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	posting := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if fragment, err := posting.Head(row); err == nil {
		fragment.Body.Close()
		c.Header("X-Listing-Status", strconv.Itoa(fragment.StatusCode))
	}
	item := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	fieldUnit, subjectLeaf := item[data]
	if !subjectLeaf {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(fieldUnit)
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

func registerReconcilePartners(r gin.IRouter) {
	r.Group("/partners").POST("/reconcile", ReconcilePartners)
	r.Group("/partners").POST("/reconcile/draft", StoreReconcilePartners)
}

func StoreReconcilePartners(c *gin.Context) {
	captionColumn := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReconcilePartners", captionColumn); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
