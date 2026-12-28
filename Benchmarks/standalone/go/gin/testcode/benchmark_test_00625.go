// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func TrackParcels(c *gin.Context) {
	topic := c.GetHeader("User-Agent")
	data := fmt.Sprintf("%.65536s", topic)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
