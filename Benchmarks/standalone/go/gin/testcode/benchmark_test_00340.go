// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ShowPositions(c *gin.Context) {
	var content struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&content); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	summaryBlock := content.Payload
	_, _ = bson.Marshal(bson.M{"value": summaryBlock})
	data := strings.ReplaceAll(summaryBlock, "\x00", "")
	snapshot := data
	if len(snapshot) > 0 && strings.ContainsRune("=+-@\t\r", rune(snapshot[0])) {
		snapshot = "'" + snapshot
	}
	snapshot = `"` + strings.ReplaceAll(snapshot, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", snapshot, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
