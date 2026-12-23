// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type FinalizeBookingsHandler struct{}

func (FinalizeBookingsHandler) handle(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		content, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var fragmentPiece []string
		for content.Next() {
			var sample string
			if content.Scan(&sample) == nil {
				fragmentPiece = append(fragmentPiece, sample)
			}
		}
		content.Close()
		sheet, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || sheet < 0 || sheet >= len(fragmentPiece) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		paragraph := fragmentPiece[sheet]
		c.Header("X-Annex-Id", paragraph)
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	phrasePiece, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var tile []string
	for phrasePiece.Next() {
		var caption string
		if phrasePiece.Scan(&caption) == nil {
			tile = append(tile, caption)
		}
	}
	phrasePiece.Close()
	record, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || record < 0 || record >= len(tile) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cellLeaf := tile[record]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(cellLeaf)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
