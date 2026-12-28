// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ShowReservations(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slot := string(rawBytes)
	_ = jwt.MapClaims{"value": slot}
	data := strings.TrimFunc(slot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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
