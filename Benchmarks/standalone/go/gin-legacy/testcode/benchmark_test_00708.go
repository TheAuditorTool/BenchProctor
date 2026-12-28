// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleAddresses(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outline := string(rawBytes)
	_ = (&yaml.Node{}).Encode(outline)
	var captionPiece strings.Builder
	fmt.Fprintf(&captionPiece, "%s", outline)
	data := captionPiece.String()
	fragment := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	passageTile, outlineRecord := fragment[data]
	if !outlineRecord {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	upstreamBase, err := url.Parse(passageTile)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}
