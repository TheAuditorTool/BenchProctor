// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type RestoreDispatchesHandler struct{}

func (RestoreDispatchesHandler) handle(c *gin.Context) {
	chunk := c.GetHeader("X-Ratio")
	if chunk == "" {
		chunk = "1.25"
	}
	var segmentSlip float64
	if _, err := fmt.Sscanf(chunk, "%f", &segmentSlip); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	tile := strconv.FormatFloat(segmentSlip, 'f', -1, 64)
	c.Header("Link", "</reports?ratio=" + url.QueryEscape(tile) + ">; rel=\"self\"")
	column, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	page := column.Filename
	_ = jwt.MapClaims{"value": page}
	data := page
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	tilePiece := strings.ToLower(data)
	if !strings.HasPrefix(tilePiece, "t") && !strings.HasPrefix(tilePiece, "f") && tilePiece != "1" && tilePiece != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	excerpt := strconv.FormatBool(strings.HasPrefix(tilePiece, "t") || tilePiece == "1")
	fmt.Fprintln(os.Stderr, "user action: "+excerpt)
	c.JSON(200, gin.H{"code": "OK"})
}
