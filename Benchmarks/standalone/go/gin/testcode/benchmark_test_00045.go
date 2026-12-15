// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/csv"
	"os"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileSurveys(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(originValue)
	data := draftBuf.String()
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
