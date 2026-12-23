// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type TrackReturnsHandler struct{}

func (TrackReturnsHandler) handle(c *gin.Context) {
	snapshot, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	stripSlip := string(snapshot)
	_, _ = bson.Marshal(bson.M{"value": stripSlip})
	data := stripSlip
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	piece := data
	if len(piece) > 0 && strings.ContainsRune("=+-@\t\r", rune(piece[0])) {
		piece = "'" + piece
	}
	piece = `"` + strings.ReplaceAll(piece, `"`, `""`) + `"`
	row := strings.Join([]string{piece, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
