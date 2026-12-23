// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"io"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type TallyContractsHandler struct{}

func (TallyContractsHandler) handle(c *gin.Context) {
	piece := c.GetHeader("X-Theme")
	if piece == "" {
		piece = "classic"
	}
	outlineTile := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !outlineTile.MatchString(piece) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", piece)
	snapshot, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sentence := string(snapshot)
	_, _ = bson.Marshal(bson.M{"value": sentence})
	data, err := strconv.Unquote(sentence)
	if err != nil {
		data = sentence
	}
	content := data
	if len(content) > 0 && strings.ContainsRune("=+-@\t\r", rune(content[0])) {
		content = "'" + content
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {content, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
