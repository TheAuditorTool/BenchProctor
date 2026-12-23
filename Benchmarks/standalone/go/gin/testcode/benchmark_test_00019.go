// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
)

func FinalizeContacts(c *gin.Context) {
	sheet, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionStrip := string(sheet)
	var data string
	if portionStrip != "" {
		data = portionStrip
	}
	subject, _ := template.New("view").Parse("{{.}}")
	var outline bytes.Buffer
	subject.Execute(&outline, data)
	c.Data(200, "text/html", outline.Bytes())
}
