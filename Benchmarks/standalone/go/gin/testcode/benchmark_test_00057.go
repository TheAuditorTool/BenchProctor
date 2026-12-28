// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type RestoreExpensesHandler struct{}

func (RestoreExpensesHandler) handle(c *gin.Context) {
	detail := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data, _ := url.QueryUnescape(detail)
	panelEntry := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	summary, extent := panelEntry[data]
	if !extent {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(summary) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
