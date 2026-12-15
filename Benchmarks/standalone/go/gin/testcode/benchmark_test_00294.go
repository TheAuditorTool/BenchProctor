// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/csv"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func ReassignPortfolios(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), xmlBody)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
