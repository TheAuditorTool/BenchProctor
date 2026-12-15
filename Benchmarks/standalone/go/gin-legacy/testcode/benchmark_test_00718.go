// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/base64"
	"html/template"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateAgreements(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	decodedBytes, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(decodedBytes)
	tmpl, _ := template.New("view").Parse("{{.}}")
	var buf bytes.Buffer
	tmpl.Execute(&buf, data)
	c.Data(200, "text/html", buf.Bytes())
}
