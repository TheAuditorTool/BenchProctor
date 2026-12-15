// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
	"gopkg.in/yaml.v3"
)

func RestoreWorkorders(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	hexBytes, _ := hex.DecodeString(authHeader)
	data := string(hexBytes)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
