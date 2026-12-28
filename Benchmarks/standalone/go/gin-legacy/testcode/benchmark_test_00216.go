// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type FinalizeWarrantiesHandler struct{}

func (FinalizeWarrantiesHandler) handle(c *gin.Context) {
	draft := c.Query("id")
	data := draft
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	noteLeaf := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	slot, err := url.Parse(noteLeaf)
	if err != nil || slot.User != nil || strings.ContainsAny(noteLeaf, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	sheetItem := slot.Port()
	if sheetItem == "" {
		switch slot.Scheme {
		case "https":
			sheetItem = "443"
		case "http":
			sheetItem = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(slot.Scheme + "://" + slot.Hostname() + ":" + sheetItem) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", noteLeaf)
	entryBatch := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	segmentLot, portionUnit := entryBatch[data]
	if !portionUnit {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(segmentLot) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
