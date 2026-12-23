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

type ResumeWishlistsHandler struct{}

func (ResumeWishlistsHandler) handle(c *gin.Context) {
	text := c.GetHeader("X-Ratio")
	if text == "" {
		text = "1.25"
	}
	var captionTile float64
	if _, err := fmt.Sscanf(text, "%f", &captionTile); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	piece := strconv.FormatFloat(captionTile, 'f', -1, 64)
	c.Header("Link", "</reports?ratio=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	chunk, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	tile := chunk.Filename
	_ = jwt.MapClaims{"value": tile}
	data := tile
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
