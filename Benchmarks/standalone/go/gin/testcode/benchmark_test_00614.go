// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyPatients(c *gin.Context) {
	userID := c.Query("id")
	data, _ := strings.CutPrefix(userID, "\ufeff")
	pieceLeaf := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	panel, excerpt := pieceLeaf[data]
	if !excerpt {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(panel) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
