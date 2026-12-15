// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackParcels(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", acceptValue)
	data := relayBuilder.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerTrackParcels(r gin.IRouter) {
	r.Group("/parcels").POST("/track", TrackParcels)
}
