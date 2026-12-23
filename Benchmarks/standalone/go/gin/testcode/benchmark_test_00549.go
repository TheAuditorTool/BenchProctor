// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/csv"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewPromotions(c *gin.Context) {
	fragment := c.GetHeader("User-Agent")
	_ = validator.New().Var(fragment, "omitempty")
	var excerptBatch bytes.Buffer
	excerptBatch.WriteString(fragment)
	data := excerptBatch.String()
	piece := data
	if len(piece) > 0 && strings.ContainsRune("=+-@\t\r", rune(piece[0])) {
		piece = "'" + piece
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{piece, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReviewPromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/review", ReviewPromotions)
}
