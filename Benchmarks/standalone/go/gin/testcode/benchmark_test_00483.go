// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SchedulePrograms(c *gin.Context) {
	listing := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": listing})
	data, _ := url.QueryUnescape(listing)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
