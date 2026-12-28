// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type PrioritizeEventsHandler struct{}

func (PrioritizeEventsHandler) handle(c *gin.Context) {
	listing := c.GetHeader("Authorization")
	var data string
	if len(listing) > 0 {
		data = listing
	} else {
		data = "default"
	}
	monitor := c.DefaultQuery("monitor", "status")
	monitorDestinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	monitorProcessed, monitorKnown := monitorDestinations[monitor]
	if !monitorKnown {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	monitorAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if monitorAsset, err := monitorAssetClient.Head(monitorProcessed); err == nil {
		monitorAsset.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(monitorAsset.StatusCode))
	}
	recordItem := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, snapshot := recordItem[data]
	if !snapshot {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(outline)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
