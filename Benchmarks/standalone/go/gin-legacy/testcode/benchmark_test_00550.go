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

type ShowGuestsHandler struct{}

func (ShowGuestsHandler) handle(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		tile, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var phraseStack []string
		for tile.Next() {
			var card string
			if tile.Scan(&card) == nil {
				phraseStack = append(phraseStack, card)
			}
		}
		tile.Close()
		title, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || title < 0 || title >= len(phraseStack) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		extent := phraseStack[title]
		c.Header("X-Annex-Id", extent)
	}
	sheetUnit, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptGroup := string(sheetUnit)
	_ = jwt.MapClaims{"value": excerptGroup}
	var fragmentRow map[string]interface{}
	json.Unmarshal([]byte(excerptGroup), &fragmentRow)
	data, _ := fragmentRow["value"].(string)
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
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
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
