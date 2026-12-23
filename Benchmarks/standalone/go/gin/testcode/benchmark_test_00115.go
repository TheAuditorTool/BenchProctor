// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignQuotes(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	piece := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": piece})
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(piece)
	fieldSheet := c.DefaultQuery("avatar", "default.png")
	cell := "https://cdn.gocdn.net/catalog/" + url.PathEscape(fieldSheet)
	detail := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if entry, err := detail.Head(cell); err == nil {
		entry.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(entry.StatusCode))
	}
	fieldItem := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	phrase, err := fieldItem.Head(data)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	phrase.Body.Close()
	if phrase.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
