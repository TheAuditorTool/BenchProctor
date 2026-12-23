// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveDeposits(c *gin.Context) {
	var detail struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&detail); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	postingItem := detail.Payload
	_, _ = bson.Marshal(bson.M{"value": postingItem})
	data := strings.ReplaceAll(postingItem, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
