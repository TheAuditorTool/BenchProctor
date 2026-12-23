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

func TrackAllocations(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		sample, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var headingLine []string
		for sample.Next() {
			var content string
			if sample.Scan(&content) == nil {
				headingLine = append(headingLine, content)
			}
		}
		sample.Close()
		record, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || record < 0 || record >= len(headingLine) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		sheet := headingLine[record]
		c.Header("X-Annex-Id", sheet)
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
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

func registerTrackAllocations(r gin.IRouter) {
	r.Group("/allocations").POST("/track", TrackAllocations)
}
