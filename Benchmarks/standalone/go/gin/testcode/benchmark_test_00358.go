// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"fmt"
	"html/template"
	"io"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func UpdateCollections(c *gin.Context) {
	signoff := c.DefaultQuery("signoff", "Regards")
	remark := bluemonday.UGCPolicy().Sanitize(signoff)
	redisClient.Set(context.Background(), "page:signoff", remark, time.Hour)
	slotStack, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	topic := string(slotStack)
	data := fmt.Sprintf("%.65536s", topic)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
