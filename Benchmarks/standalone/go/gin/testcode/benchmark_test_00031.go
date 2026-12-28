// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmPromotions(c *gin.Context) {
	quote := c.GetHeader("X-Custom-Header")
	snapshotExtent, _ := hex.DecodeString(quote)
	data := string(snapshotExtent)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
