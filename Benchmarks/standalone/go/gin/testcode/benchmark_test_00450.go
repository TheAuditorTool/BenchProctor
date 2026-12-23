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

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeDevices(c *gin.Context) {
	sentence := c.GetHeader("X-Theme")
	if sentence == "" {
		sentence = "classic"
	}
	noticeItem := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !noticeItem.MatchString(sentence) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", sentence)
	caption, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detail := string(caption)
	_, _ = bson.Marshal(bson.M{"value": detail})
	data, err := strconv.Unquote(detail)
	if err != nil {
		data = detail
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSummarizeDevices(r gin.IRouter) {
	r.Group("/devices").POST("/summarize", SummarizeDevices)
}
