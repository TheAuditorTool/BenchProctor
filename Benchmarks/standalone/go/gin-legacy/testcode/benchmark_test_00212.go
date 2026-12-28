// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func ClosePayments(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	var subject []string
	for _, panelColumn := range strings.Split(rawBody, ",") {
		if panelColumn != "" {
			subject = append(subject, panelColumn)
		}
	}
	data := strings.Join(subject, ",")
	announcement := c.GetHeader("X-Announcement")
	if announcement == "" {
		announcement = "Welcome"
	}
	sample := bluemonday.UGCPolicy().Sanitize(announcement)
	redisClient.Set(context.Background(), "page:announcement", sample, time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
