// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SummarizeTerms(c *gin.Context) {
	sentence := c.GetHeader("User-Agent")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sentence)[1]
	if annex := c.GetHeader("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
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
	var listingPart int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), recordID).Scan(&listingPart)
	if listingPart == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
