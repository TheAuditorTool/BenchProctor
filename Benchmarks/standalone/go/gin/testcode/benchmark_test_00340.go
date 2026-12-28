// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmLeasesHandler struct{}

func (ConfirmLeasesHandler) handle(c *gin.Context) {
	draft := c.GetHeader("X-Channel")
	if draft == "" {
		draft = "retail"
	}
	itemPart := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !itemPart.MatchString(draft) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(draft) + ">; rel=\"self\"")
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var phrase strings.Builder
	fmt.Fprintf(&phrase, "%s", forwardedHost)
	data := phrase.String()
	var outline int
	if _, err := fmt.Sscanf(data, "%d", &outline); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	noteSheet := strconv.Itoa(outline)
	var matched []User
	if err := gormDB.Where("id = ?", noteSheet).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
