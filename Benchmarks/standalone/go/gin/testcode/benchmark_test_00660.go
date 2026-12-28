// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReserveSubscriptions(c *gin.Context) {
	segment := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": segment})
	var data string
	if segment != "" {
		data = segment
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if sentencePage, draft := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; draft {
		data = sentencePage
	}
	phrase := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(phrase)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
