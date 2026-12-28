// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func MergeWarranties(c *gin.Context) {
	card, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sampleSheet := string(card)
	data := sampleSheet
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	outline, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var textCard []string
	for outline.Next() {
		var segmentTile string
		if outline.Scan(&segmentTile) == nil {
			textCard = append(textCard, segmentTile)
		}
	}
	outline.Close()
	excerptPiece, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || excerptPiece < 0 || excerptPiece >= len(textCard) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	elementSlip := textCard[excerptPiece]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", elementSlip)
	c.JSON(200, gin.H{"code": "OK"})
}
