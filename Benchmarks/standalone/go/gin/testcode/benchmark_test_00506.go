// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestorePrograms(c *gin.Context) {
	fragment := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": fragment})
	data := fragment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	topicSlip := c.DefaultQuery("channel", "retail")
	sentence := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !sentence.MatchString(topicSlip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(topicSlip) + ">; rel=\"self\"")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRestorePrograms(r gin.IRouter) {
	r.Group("/programs").POST("/restore", RestorePrograms)
}
