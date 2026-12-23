// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
)

func PlanShipments(c *gin.Context) {
	memo, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slotStrip := string(memo)
	data := fmt.Sprintf("%.65536s", slotStrip)
	passage := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	extent, page := passage[data]
	if !page {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(extent) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
