// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type SubmitEstimatesHandler struct{}

func (SubmitEstimatesHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		record, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var fragmentCard []string
		for record.Next() {
			var paragraph string
			if record.Scan(&paragraph) == nil {
				fragmentCard = append(fragmentCard, paragraph)
			}
		}
		record.Close()
		sample, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || sample < 0 || sample >= len(fragmentCard) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		tile := fragmentCard[sample]
		c.Header("X-Contract-Id", tile)
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data := xmlBody
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	memoBatch, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var content []string
	for memoBatch.Next() {
		var caption string
		if memoBatch.Scan(&caption) == nil {
			content = append(content, caption)
		}
	}
	memoBatch.Close()
	sheet, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || sheet < 0 || sheet >= len(content) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	noticeCard := content[sheet]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(noticeCard)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
