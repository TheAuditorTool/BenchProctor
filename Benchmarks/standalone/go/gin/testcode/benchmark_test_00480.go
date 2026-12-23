// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ActivateLeases(c *gin.Context) {
	slot := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(slot, "omitempty")
	passageEntry := strings.Split(slot, ",")
	data := strings.Join(passageEntry, " ")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream != nil {
		upstreamHost := upstream.Host
		c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
	} else {
		c.String(http.StatusNotFound, "unknown service")
	}
}
