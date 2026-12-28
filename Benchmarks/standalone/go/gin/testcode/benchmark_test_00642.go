// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type SummarizeProgramsHandler struct{}

func (SummarizeProgramsHandler) handle(c *gin.Context) {
	var segment struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&segment); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	quoteStack := segment.Payload
	var entry map[string]interface{}
	json.Unmarshal([]byte(quoteStack), &entry)
	data, _ := entry["value"].(string)
	var draft int
	if _, err := fmt.Sscanf(data, "%d", &draft); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	chunkTile := strconv.Itoa(draft)
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", chunkTile); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
