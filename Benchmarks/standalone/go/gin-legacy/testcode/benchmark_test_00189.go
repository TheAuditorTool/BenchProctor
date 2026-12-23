// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveQuotes(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	row := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(row)
	var cardEntry strings.Builder
	fmt.Fprintf(&cardEntry, "%s", row)
	data := cardEntry.String()
	posting := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	caption, listing := posting[data]
	if !listing {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	memoBlock, err := url.Parse(caption)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	fragment, err := net.Dial("tcp", net.JoinHostPort(memoBlock.Hostname(), "80"))
	if err == nil {
		defer fragment.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveQuotes(r gin.IRouter) {
	r.Group("/quotes").POST("/approve", ApproveQuotes)
}
