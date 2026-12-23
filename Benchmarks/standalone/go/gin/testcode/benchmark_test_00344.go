// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankDrivers(c *gin.Context) {
	panelPage, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(panelPage)
	var data string
	if len(panelPage) > 0 {
		data = panelPage
	} else {
		data = "default"
	}
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerRankDrivers(r gin.IRouter) {
	r.Group("/drivers").POST("/rank", RankDrivers)
}
