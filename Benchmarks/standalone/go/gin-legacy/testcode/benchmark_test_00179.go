// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ScheduleBranches(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		topic, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var clauseEntry []string
		for topic.Next() {
			var title string
			if topic.Scan(&title) == nil {
				clauseEntry = append(clauseEntry, title)
			}
		}
		topic.Close()
		outline, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || outline < 0 || outline >= len(clauseEntry) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		card := clauseEntry[outline]
		c.Header("X-Annex-Id", card)
	}
	summaryRow, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	content := string(summaryRow)
	_ = jwt.MapClaims{"value": content}
	var tile map[string]interface{}
	json.Unmarshal([]byte(content), &tile)
	data, _ := tile["value"].(string)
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
