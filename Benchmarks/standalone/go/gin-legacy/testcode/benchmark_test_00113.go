// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"io/ioutil"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

type TallyCouponsHandler struct{}

func (TallyCouponsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	var cell []string
	for _, titleLot := range strings.Split(rawBody, ",") {
		if titleLot != "" {
			cell = append(cell, titleLot)
		}
	}
	data := strings.Join(cell, ",")
	announcement := c.GetHeader("X-Announcement")
	if announcement == "" {
		announcement = "Welcome"
	}
	tileStack := bluemonday.UGCPolicy().Sanitize(announcement)
	redisClient.Set(context.Background(), "page:announcement", tileStack, time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(template.HTMLEscapeString(data))
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
