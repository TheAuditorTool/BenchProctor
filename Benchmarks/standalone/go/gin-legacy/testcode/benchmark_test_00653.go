// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type FinalizeStoresHandler struct{}

func (FinalizeStoresHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		sample, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var draftSlip []string
		for sample.Next() {
			var sheet string
			if sample.Scan(&sheet) == nil {
				draftSlip = append(draftSlip, sheet)
			}
		}
		sample.Close()
		caption, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || caption < 0 || caption >= len(draftSlip) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		tile := draftSlip[caption]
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
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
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
