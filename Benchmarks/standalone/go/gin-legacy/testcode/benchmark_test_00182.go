// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ExtendChannels(c *gin.Context) {
	extent := c.DefaultQuery("ratio", "1.25")
	var draftColumn float64
	if _, err := fmt.Sscanf(extent, "%f", &draftColumn); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	element := strconv.FormatFloat(draftColumn, 'f', -1, 64)
	c.Header("X-Ratio", element)
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	captionTile := strings.ToLower(data)
	if !strings.HasPrefix(captionTile, "t") && !strings.HasPrefix(captionTile, "f") && captionTile != "1" && captionTile != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	listingBlock := strconv.FormatBool(strings.HasPrefix(captionTile, "t") || captionTile == "1")
	trustedSettings.Store("partner_callback_host", listingBlock)
	c.JSON(200, gin.H{"code": "OK"})
}
