// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateCredits(c *gin.Context) {
	title := c.Query("id")
	_ = (&yaml.Node{}).Encode(title)
	var draftLot bytes.Buffer
	draftLot.WriteString(title)
	data := draftLot.String()
	var panelPiece int
	if _, err := fmt.Sscanf(data, "%d", &panelPiece); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if panelPiece < 0 {
		panelPiece = 0
	} else if panelPiece > 2147483647 {
		panelPiece = 2147483647
	}
	postingEntry := strconv.Itoa(panelPiece)
	requested, err := strconv.Atoi(postingEntry)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	noteBatch := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(noteBatch)))
}

func registerRateCredits(r gin.IRouter) {
	r.Group("/credits").POST("/rate", RateCredits)
}
