// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PauseClinics(c *gin.Context) {
	userID := c.Query("id")
	var topic strings.Builder
	fmt.Fprintf(&topic, "%s", userID)
	data := topic.String()
	rowColumn := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	element, panel := rowColumn[data]
	if !panel {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(element, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
