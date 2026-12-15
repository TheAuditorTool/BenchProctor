// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PriceTerms(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	hexBytes, _ := hex.DecodeString(authHeader)
	data := string(hexBytes)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerPriceTerms(r gin.IRouter) {
	r.Group("/terms").POST("/price", PriceTerms)
}
