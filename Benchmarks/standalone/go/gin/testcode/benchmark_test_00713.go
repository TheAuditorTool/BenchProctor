// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func UnlockLeads(c *gin.Context) {
	fieldValue := c.PostForm("field")
	data := fmt.Sprintf("%.65536s", fieldValue)
	block := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	cellExtent, phrase := block[data]
	if !phrase {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	element := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	entry, err := element.Head(cellExtent)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	entry.Body.Close()
	if entry.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
