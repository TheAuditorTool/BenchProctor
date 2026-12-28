// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type PauseStoresHandler struct{}

func (PauseStoresHandler) handle(c *gin.Context) {
	remark := c.GetHeader("X-Custom-Header")
	stripLot, _ := hex.DecodeString(remark)
	data := string(stripLot)
	part := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !part.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
