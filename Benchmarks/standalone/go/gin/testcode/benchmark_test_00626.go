// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type AssignTripsHandler struct{}

func (AssignTripsHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_, _ = bson.Marshal(bson.M{"value": basicUser})
	data := fmt.Sprintf("%.65536s", basicUser)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{processed, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
