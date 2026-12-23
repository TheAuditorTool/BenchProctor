// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
)

func AssignVehicles(c *gin.Context) {
	page, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelSlip := string(page)
	data := fmt.Sprintf("%.65536s", panelSlip)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
